import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-hero text-hero-foreground">
      <div className="container grid gap-10 px-8 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Бренд и описание */}
        <div className="space-y-4">
          <h2 className="text-2xl font-serif font-bold">Roast Ritual</h2>
          <p className="text-body text-hero-foreground/80">
            Small-batch coffees, careful sourcing, and brewing tools chosen for
            everyday ritual.
          </p>
        </div>

        {/* Навигация */}
        <div className="space-y-4">
          <h3 className="text-h6 font-semibold text-hero-foreground">Navigation</h3>
          <nav className="flex flex-col gap-3">
            <Link
              to="/products"
              className="text-body text-hero-foreground/80 transition duration-300 ease-in hover:text-hero-foreground"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-body text-hero-foreground/80 transition duration-300 ease-in hover:text-hero-foreground"
            >
              About
            </Link>
            <Link
              to="/blog"
              className="text-body text-hero-foreground/80 transition duration-300 ease-in hover:text-hero-foreground"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="text-body text-hero-foreground/80 transition duration-300 ease-in hover:text-hero-foreground"
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Способы оплаты */}
        <div className="space-y-4">
          <h3 className="text-h6 font-semibold text-hero-foreground">Payment Methods</h3>
          <div className="flex flex-wrap gap-3">
            <span className="rounded bg-hero-foreground/10 px-3 py-1 text-sm">Visa</span>
            <span className="rounded bg-hero-foreground/10 px-3 py-1 text-sm">Mastercard</span>
            <span className="rounded bg-hero-foreground/10 px-3 py-1 text-sm">PayPal</span>
            <span className="rounded bg-hero-foreground/10 px-3 py-1 text-sm">Apple Pay</span>
          </div>
        </div>

        {/* Контакты */}
        <div className="space-y-4">
          <h3 className="text-h6 font-semibold text-hero-foreground">Contact Us</h3>
          <div className="space-y-2 text-body text-hero-foreground/80">
            <p>Email: hello@roastritual.com</p>
            <p>Phone: +1 (555) 123-4567</p>
            <p>Hours: Mon-Fri 9am-6pm</p>
          </div>
        </div>
      </div>

      {/* Нижний колонтитул с копирайтом */}
      <div className="border-t border-hero-foreground/10 py-6">
        <div className="container px-8 text-center text-sm text-hero-foreground/75">
          <p>&copy; {new Date().getFullYear()} Roast Ritual. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
