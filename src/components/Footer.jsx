export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white dark:text-gray-200 py-16 mt-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h2 className="text-3xl font-serif tracking-widest text-brand-rose">LUVIA</h2>
          <p className="text-xs leading-relaxed opacity-60 max-w-xs">
            Crafting timeless beauty rituals through sustainable, high-performance skincare.
            Embrace your natural radiance.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest mb-6 font-bold text-brand-terracotta">Shop</h4>
          <ul className="text-xs space-y-3 opacity-60">
            <li className="hover:text-brand-rose cursor-pointer transition-colors">By Concern</li>
            <li className="hover:text-brand-rose cursor-pointer transition-colors">By Product Type</li>
            <li className="hover:text-brand-rose cursor-pointer transition-colors">New Arrivals</li>
            <li className="hover:text-brand-rose cursor-pointer transition-colors">Best Sellers</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest mb-6 font-bold text-brand-terracotta">Company</h4>
          <ul className="text-xs space-y-3 opacity-60">
            <li className="hover:text-brand-rose cursor-pointer transition-colors">Our Story</li>
            <li className="hover:text-brand-rose cursor-pointer transition-colors">Ingredients</li>
            <li className="hover:text-brand-rose cursor-pointer transition-colors">Sustainability</li>
            <li className="hover:text-brand-rose cursor-pointer transition-colors">Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest mb-6 font-bold text-brand-terracotta">Newsletter</h4>
          <p className="text-[10px] mb-4 opacity-50">Subscribe for exclusive offers and beauty tips.</p>
          <div className="flex border-b border-white/20 pb-2 focus-within:border-brand-rose transition-colors">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent outline-none text-xs w-full placeholder:text-gray-600 dark:placeholder:text-gray-500" 
            />
            <button className="text-[10px] uppercase font-bold text-brand-rose hover:text-white transition-colors">Join</button>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 mt-16 text-[10px] opacity-30 gap-4">
         <span className="tracking-widest uppercase">© 2026 Luvia Beauty. All Rights Reserved.</span>
         <div className="flex gap-4">
           <span>Privacy Policy</span>
           <span>Terms of Service</span>
         </div>
      </div>
    </footer>
  );
}