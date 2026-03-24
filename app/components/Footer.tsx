export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-zinc-400">
        © {new Date().getFullYear()} DEV. Tous droits réservés.
      </div>
    </footer>
  );
}
