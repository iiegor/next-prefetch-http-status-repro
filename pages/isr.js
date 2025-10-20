export default function ISR({ timestamp }) {
  return (
    <div>
      <h1>Hello from ISR!</h1>
      <p>Last updated at: {new Date(timestamp).toLocaleString()}</p>
    </div>
  );
}

export function getStaticProps() {
  return {
    props: { timestamp: Date.now() },
    revalidate: 300
  }
}