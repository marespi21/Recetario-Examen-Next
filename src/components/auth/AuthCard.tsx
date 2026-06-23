import Link from "next/link";

type Props = {
    eyebrow: string;
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
};

// Contenedor premium para formularios de auth
export default function AuthCard({ eyebrow, title, subtitle, children, footer }: Props) {
    return (
        <section className="landing-section flex items-center justify-center min-h-[calc(100vh-12rem)]">
            <div className="w-full max-w-md px-4">
                <div className="card-premium p-8 md:p-10">
                    {/* Marca */}
                    <div className="text-center mb-8">
                        <Link href="/" className="inline-flex flex-col items-center gap-1 no-underline group">
                            <span className="flex items-baseline gap-2">
                                <span className="font-serif text-xl text-mars-gold tracking-[0.14em] font-semibold group-hover:text-mars-gold-light transition-colors">
                                    RECETARIO
                                </span>
                            </span>
                            <span className="w-8 h-px bg-mars-gold/30 group-hover:w-12 transition-all duration-500" />
                        </Link>
                    </div>

                    <p className="eyebrow text-center mb-3">{eyebrow}</p>
                    <h1 className="font-serif text-2xl md:text-3xl text-mars-text text-center font-semibold tracking-tight">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-mars-muted text-sm text-center font-light mt-3 leading-relaxed">
                            {subtitle}
                        </p>
                    )}

                    <div className="mt-8">{children}</div>

                    {footer && (
                        <div className="mt-8 pt-6 border-t border-white/[0.06] text-center text-sm text-mars-muted">
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
