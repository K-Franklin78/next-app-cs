export const metadata = { title: "Contact – Next Portfolio" };

export default function ContactPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="text-neutral-700">
        Email:{" "}
        <a className="text-blue-600 underline" href="mailto:you@example.com">
          you@example.com
        </a>
      </p>
      <p className="text-neutral-700">
        LinkedIn:{" "}
        <a
          className="text-blue-600 underline"
          href="https://linkedin.com/in/yourprofile"
          target="_blank">
          linkedin.com/in/yourprofile
        </a>
      </p>
      <p className="text-neutral-700">
        GitHub:{" "}
        <a
          className="text-blue-600 underline"
          href="https://github.com/yourname"
          target="_blank">
          @yourname
        </a>
      </p>
    </section>
  );
}
