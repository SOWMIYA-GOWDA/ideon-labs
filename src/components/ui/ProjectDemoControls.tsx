export function DemoReset({ onReset }: { onReset: () => void }) {
  return <button type="button" className="demo-control demo-reset" onClick={onReset}>Reset</button>;
}
