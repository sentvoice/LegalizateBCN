export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img 
        src="/logo.jpg" 
        alt="Legalizate Abogados" 
        className="h-12 w-auto"
      />
      
      <div>
        <div className="font-display font-bold text-2xl text-navy leading-none">
          LEGALIZATE
        </div>
        <div className="text-gold text-xs tracking-[0.3em] mt-1">
          ABOGADOS
        </div>
      </div>
    </div>
  );
}
