type Props = { emoji: string; title: string; description: string };

export default function EmptyState({ emoji, title, description }: Props) {
  return (
    <div className="card-premium p-12 md:p-16 text-center">
      <p className="text-4xl mb-4 opacity-60">{emoji}</p>
      <h3 className="font-serif text-xl text-mars-text mb-2">{title}</h3>
      <p className="text-mars-muted text-sm font-light">{description}</p>
    </div>
  );
}
