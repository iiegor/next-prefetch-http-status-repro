export default function SSG({ timestamp }) {
  return (
    <div>
      <h1>Hello from SSG!</h1>
      <p>Last updated at: {new Date(timestamp).toLocaleString()}</p>
    </div>
  );
}

export function getStaticProps() {
  return {
    props: { timestamp: Date.now() },
  }
}