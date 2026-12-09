interface TheRouteLogoProps {
  className?: string;
}

export function TheRouteLogo({ className = 'h-16 w-auto' }: TheRouteLogoProps) {
  return (
    <img
      src="/assets/aistudio/SPARKLING__1__c628afb1.png"
      alt="Sparkling Events & Entertainment"
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none drop-shadow-[0_1px_4px_rgba(20,18,16,0.28)]`}
    />
  );
}
