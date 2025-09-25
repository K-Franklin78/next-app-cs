export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Your Name — All rights reserved.
      </div>
    </footer>
  );
}
