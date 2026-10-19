import { ComponentType, ReactNode } from 'react';

type ProviderComponent = ComponentType<{ children: ReactNode }>;

type Props = {
  providers: ProviderComponent[];
  children: ReactNode;
};

function ComposeProviders({ providers, children }: Props) {
  return providers.reduceRight<ReactNode>((tree, Provider) => <Provider>{tree}</Provider>, children);
}

export default ComposeProviders;
