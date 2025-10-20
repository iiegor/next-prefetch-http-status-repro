export default function Example({ timestamp }) {
  return <h1>Hello World! {timestamp}</h1>;
}

export function getStaticProps() {
  return {
    props: { timestamp: Date.now() },
    revalidate: 300
  }
}