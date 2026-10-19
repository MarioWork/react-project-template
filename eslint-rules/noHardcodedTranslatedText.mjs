import fs from 'node:fs';

// Reads translations.ts with a regex instead of running it, so the rule needs no ts-node or esbuild.
function loadTranslationValuesToKeys(translationsPath) {
  const source = fs.readFileSync(translationsPath, 'utf-8');
  const valueToKey = new Map();
  const pattern = /'((?:[^'\\]|\\.)*)':\s*'((?:[^'\\]|\\.)*)'/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    const key = match[1].replace(/\\'/g, "'");
    const value = match[2].replace(/\\'/g, "'");
    if (!valueToKey.has(value)) valueToKey.set(value, key);
  }
  return valueToKey;
}

const TEXT_MATCHER_NAMES = new Set(['getByText', 'getByPlaceholder', 'toContainText', 'toHaveText']);

function calleeName(callee) {
  if (callee.type === 'MemberExpression' && callee.property.type === 'Identifier') return callee.property.name;
  if (callee.type === 'Identifier') return callee.name;

  return null;
}

const rule = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow hardcoding UI copy that exists in a translations file inside e2e selectors/assertions — reference the translation value instead so tests cannot silently drift from renamed copy.',
    },
    schema: [
      {
        type: 'object',
        properties: {
          translationsPath: {
            type: 'string',
            description:
              'Absolute path to the translations module/JSON to scan for key/value pairs (e.g. path.resolve(import.meta.dirname, "../src/translations.ts")).',
          },
          minLength: {
            type: 'number',
            description:
              'Skip strings shorter than this (avoids false positives on generic short values like "OK"). Default 4.',
          },
        },
        required: ['translationsPath'],
        additionalProperties: false,
      },
    ],
    messages: {
      hardcoded:
        "'{{text}}' matches a value in the translations file — import it (e.g. `translations.en['{{key}}']`) instead of hardcoding the string, so a renamed translation breaks the build instead of silently breaking this test.",
    },
  },
  create(context) {
    const options = context.options[0] ?? {};
    const minLength = options.minLength ?? 4;
    const valueToKey = loadTranslationValuesToKeys(options.translationsPath);

    function checkStringLiteral(node) {
      if (typeof node?.value !== 'string') return;
      const text = node.value;
      const key = valueToKey.get(text);
      if (key === undefined) return;
      // Short strings ("1", "OK") match unrelated translations by chance.
      if (text.trim().length < minLength) return;
      context.report({ node, messageId: 'hardcoded', data: { text, key } });
    }

    return {
      CallExpression(node) {
        const name = calleeName(node.callee);
        if (!name || !TEXT_MATCHER_NAMES.has(name)) return;

        const arg = node.arguments[0];
        if (arg?.type === 'Literal') checkStringLiteral(arg);
      },

      // getByRole('heading', { name: 'Text' }): the literal sits in an object, two levels under the call.
      Property(node) {
        if (node.key.type !== 'Identifier' || node.key.name !== 'name') return;
        if (node.value.type !== 'Literal') return;

        const ancestors = context.sourceCode.getAncestors(node);
        const objectExpr = ancestors.at(-1);
        const call = ancestors.at(-2);
        const isRoleCall =
          objectExpr?.type === 'ObjectExpression' &&
          call?.type === 'CallExpression' &&
          call.callee.type === 'MemberExpression' &&
          call.callee.property.type === 'Identifier' &&
          call.callee.property.name === 'getByRole' &&
          call.arguments.includes(objectExpr);
        if (!isRoleCall) return;

        checkStringLiteral(node.value);
      },
    };
  },
};

export default rule;
