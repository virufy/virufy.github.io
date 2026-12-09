import { TitleProps } from '../themes';

export default function Title({ Text, H, TitleClassProps, as = 'h1', style = {} }) {
  if (as === 'span') {
    return (
      <span className={`${TitleClassProps} ${TitleProps?.[H]}`}>{Text}</span>
    );
  }
  const Heading = /^(h[1-6]|p)$/.test(as) ? as : 'h1';
  return (
    <Heading className={`${TitleClassProps} ${TitleProps?.[H]}`} style={style}>
      {Text}
    </Heading>
  );
}
