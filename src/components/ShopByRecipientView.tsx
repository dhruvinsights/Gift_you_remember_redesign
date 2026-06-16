import { ActivePage } from '../types';
import { Sparkles, Heart } from 'lucide-react';

interface ShopByRecipientViewProps {
  setRecipientFilter: (rep: string) => void;
  setActivePage: (page: ActivePage) => void;
}

export default function ShopByRecipientView({ setRecipientFilter, setActivePage }: ShopByRecipientViewProps) {
  const categories = [
    {
      name: 'Mom',
      title: 'Our Loving Mother Collection',
      tagline: 'Thank her for carrying your dreams & kissing your tears.',
      cardEmoji: '🌸',
      accentColor: 'from-brand-soft-pink/20 to-brand-cream/80',
      textColor: 'text-brand-pink',
      tagColor: 'bg-brand-soft-pink/30 text-brand-pink',
      description: 'Find our legendary Love Knot, Forever Love, and Alluring Beauty necklaces coupled with touching cards expressing eternal, unbreakable motherly bonds.',
      badge: 'Most Popular'
    },
    {
      name: 'Wife',
      title: 'The Queen of Your Hearth',
      tagline: 'Sweeping her off her feet, once again.',
      cardEmoji: '💍',
      accentColor: 'from-brand-cream/70 to-[#FFFDFB]',
      textColor: 'text-brand-gold',
      tagColor: 'bg-brand-cream text-brand-gold border border-brand-gold/10',
      description: 'Whether it is your anniversary, her birthday, or just because—our custom wife keepsakes express deep loyalty, romance, and hilarious appreciation.',
      badge: 'Best Sellers'
    },
    {
      name: 'Soulmate',
      title: 'Your Ultimate Cosmic Bond',
      tagline: 'To the holder of your safety, peace, & adventures.',
      cardEmoji: '🥀',
      accentColor: 'from-brand-soft-pink/15 to-brand-cream/60',
      textColor: 'text-brand-pink',
      tagColor: 'bg-brand-soft-pink/20 text-brand-pink',
      description: 'Elegant necklaces styled to reflect deep connection and eternal union. Perfect for long-distance relationships, girlfriends, or lifelong soulmates.',
      badge: 'Trending Now'
    },
    {
      name: 'Daughter',
      title: 'Your Beautiful Princess',
      tagline: 'Straighten her crown and reassure her legacy.',
      cardEmoji: '💝',
      accentColor: 'from-brand-soft-pink/25 to-[#FFFDFB]',
      textColor: 'text-brand-pink',
      tagColor: 'bg-brand-soft-pink/30 text-brand-pink',
      description: 'Sentimental promises of guidance, protection, and unconditional pride from father or mother. Keepsakes she will preserve for decades to come.',
      badge: 'Newest Releases'
    },
    {
      name: 'Dad',
      title: 'Our Unshakable Shield',
      tagline: 'To your coach, defender, hero, & lifetime anchor.',
      cardEmoji: '👔',
      accentColor: 'from-brand-cream/40 to-gray-50',
      textColor: 'text-brand-dark',
      tagColor: 'bg-brand-cream text-brand-dark',
      description: 'Meticulously crafted sports chronographs and engraved full-grain leather wallets complete with notes thanking him for structural stability and support.',
      badge: 'Dad’s Pick'
    },
    {
      name: 'Husband',
      title: 'The Foundation of Your Tomorrow',
      tagline: 'Reassuring his strength, character & loving arms.',
      cardEmoji: '⌚',
      accentColor: 'from-brand-cream/30 to-[#FFFDFB]',
      textColor: 'text-brand-dark',
      tagColor: 'bg-brand-cream text-brand-dark',
      description: 'Gift him custom watch upgrades and secure RFID leather accessories coupled with card lyrics reaffirming your life commitment during all seasons.',
      badge: 'Warm Gifts'
    },
    {
      name: 'Sister',
      title: 'Your Lifelong Counselor',
      tagline: 'Connected by roots, aligned by hearts.',
      cardEmoji: '🍒',
      accentColor: 'from-brand-soft-pink/20 to-brand-cream/40',
      textColor: 'text-brand-pink',
      tagColor: 'bg-brand-soft-pink/25 text-brand-pink',
      description: 'Elegant jewelry celebrating sisterly bonds, shared memories, late-night councils, and indestructible family friendship.',
    },
    {
      name: 'Brother',
      title: 'Your Unspoken Guardian',
      tagline: 'Having each other’s backs through all storms.',
      cardEmoji: '🛡️',
      accentColor: 'from-brand-cream/20 to-gray-50',
      textColor: 'text-brand-dark',
      tagColor: 'bg-brand-cream text-brand-dark',
      description: 'Braided vintage leather bracelets styled with custom stainless steel locks to reinforce sibling pride and mutual protection.',
    }
  ];

  const handleSelectCategory = (recipient: string) => {
    setRecipientFilter(recipient);
    setActivePage('ALL_PRODUCTS');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:px-8" id="relation-board-root">
      
      {/* Intro section */}
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-16" id="recipients-intro">
        <div className="inline-flex items-center gap-1.5 bg-brand-cream border border-brand-pink/20 text-brand-pink px-3.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Gifts Personalized For Your Loved Ones</span>
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-bold text-brand-dark">
          Find Gifts By <span className="text-brand-pink italic">Relationship</span>
        </h1>
        <p className="text-xs text-gray-500 leading-relaxed font-semibold">
          Select who you are shopping for. Each category features jewelry, timepieces, or leather items coupled with highly personalized poetry, letters, or quotes written specifically for that relationship.
        </p>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="recipients-board-grid">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className={`flex flex-col justify-between p-6 md:p-8 rounded-2xl border border-gray-150/40 bg-gradient-to-br ${cat.accentColor} box-border hover:shadow-md transition duration-300 relative overflow-hidden`}
            id={`bento-category-${cat.name.toLowerCase()}`}
          >
            {/* badge element */}
            {cat.badge && (
              <span className="absolute top-4 right-4 z-10 bg-brand-gold text-white text-[8px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-xs font-display">
                {cat.badge}
              </span>
            )}

            <div className="space-y-4">
              {/* Card Title Emoji */}
              <div className="text-4xl" id={`category-emoji-${idx}`}>
                {cat.cardEmoji}
              </div>

              {/* Title & tags */}
              <div className="space-y-1">
                <span className={`inline-block py-0.5 px-2 rounded-md text-[9px] font-bold uppercase tracking-wider ${cat.tagColor}`}>
                  For {cat.name}
                </span>
                <h3 className="font-display text-lg md:text-xl font-bold text-brand-dark leading-snug">
                  {cat.title}
                </h3>
                <p className="text-xs font-serif italic text-gray-400 font-semibold">
                  "{cat.tagline}"
                </p>
              </div>

              {/* Text Description */}
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                {cat.description}
              </p>
            </div>

            {/* Nav button */}
            <div className="pt-6 border-t border-gray-105 mt-6 flex justify-between items-center animate-in fade-in">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-sans">
                Browse localized card messages
              </span>
              <button
                onClick={() => handleSelectCategory(cat.name)}
                className="bg-brand-pink hover:bg-brand-pink-hover text-white py-2 px-5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition cursor-pointer flex items-center gap-1.5 font-display shadow-xs"
              >
                <span>Select {cat.name}</span>
                <Heart className="w-3 h-3 fill-current text-white" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
