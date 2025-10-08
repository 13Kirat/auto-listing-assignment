export function SiteFooter() {
  return (
    <footer className="mt-12 border-t pt-8 text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Auto Showcase. All rights reserved.</p>
          <nav className="flex items-center gap-4">
            <a className="hover:text-foreground" href="#" aria-label="Privacy Policy">
              Privacy
            </a>
            <a className="hover:text-foreground" href="#" aria-label="Terms of Service">
              Terms
            </a>
            <a className="hover:text-foreground" href="#" aria-label="Contact">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
