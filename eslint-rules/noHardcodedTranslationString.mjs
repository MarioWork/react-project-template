// Only the translation values passed as rule options count, so fixture strings are never flagged.
const TEXT_QUERY_NAME = /^(get|find|query)(All)?By(Text|LabelText|PlaceholderText|DisplayValue|Title)$/;
const ROLE_QUERY_NAME = /^(get|find|query)(All)?ByRole$/;

const MESSAGE =
  'Do not hardcode translated copy in RTL queries — import the string from `translations.ts` instead of a loose literal (see react-ts-conventions-guidelines.md > Testing > Assertion strings).';

function getCalleeName(callee) {
  if (callee.type === 'MemberExpression' && callee.property.type === 'Identifier') {
    return callee.property.name;
  }
  if (callee.type === 'Identifier') {
    return callee.name;
  }
  return null;
}

export default {
  meta: {
    type: 'problem',
    schema: [
      {
        type: 'array',
        items: { type: 'string' },
      },
    ],
  },
  create(context) {
    const translationValues = new Set(context.options[0] ?? []);

    function reportIfTranslatedLiteral(node) {
      if (node && node.type === 'Literal' && typeof node.value === 'string' && translationValues.has(node.value)) {
        context.report({ node, message: MESSAGE });
      }
    }

    return {
      CallExpression(node) {
        const calleeName = getCalleeName(node.callee);
        if (!calleeName) return;

        if (TEXT_QUERY_NAME.test(calleeName)) {
          reportIfTranslatedLiteral(node.arguments[0]);
        }

        if (ROLE_QUERY_NAME.test(calleeName)) {
          const optionsArg = node.arguments[1];
          if (optionsArg && optionsArg.type === 'ObjectExpression') {
            const nameProp = optionsArg.properties.find(
              (property) =>
                property.type === 'Property' && property.key.type === 'Identifier' && property.key.name === 'name',
            );
            if (nameProp) reportIfTranslatedLiteral(nameProp.value);
          }
        }
      },
    };
  },
};
