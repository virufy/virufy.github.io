import { TitleProps } from '../themes';

export default function Title({ Text, H, TitleClassProps, as = '', style = {} }) {
  if (as === 'span') {
    return (
      <span className={`${TitleClassProps} ${TitleProps?.[H]}`}>{Text}</span>
    );
  }
  const Heading = /^h[1-6]$/.test(as) ? as : 'h1';
  return (
    <Heading className={`${TitleClassProps} ${TitleProps?.[H]}`} style={style}>{Text}</Heading>
  );
}
