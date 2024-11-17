export default function Email() {
  return (
    <div className="w-4/5">
      <input
        className="rounded-full bg-secondary-dark w-full p-4"
        type="email"
        name="email"
        id="email"
        placeholder="Email address"
      />
    </div>
  );
}
