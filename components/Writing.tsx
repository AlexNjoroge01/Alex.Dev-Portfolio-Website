
import React from 'react';
import { motion } from 'framer-motion';
import { WRITING_POSTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Writing: React.FC = () => {
  return (
    <section id="writing" className="py-48 md:py-80 bg-[#1a1a1a] text-white">
      <div className="swiss-grid mb-32 md:mb-48">
        <div className="col-span-12 lg:col-span-3">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-orange-400/60">02 / Technical Notes</h2>
        </div>
        <div className="col-span-12 lg:col-span-9">
            <h2 className="text-6xl md:text-[10vw] font-black uppercase tracking-tighter leading-[0.8] mb-8">
              Thoughts <br/> On <span className="text-[#ff4d00]">Scale.</span>
            </h2>
        </div>
      </div>

      <div className="space-y-[1px] bg-zinc-800/20">
        {WRITING_POSTS.map((post) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "circOut" }}
            viewport={{ once: true }}
            className="group relative bg-[#1a1a1a] hover:bg-zinc-900 transition-all duration-700"
          >
            <div className="swiss-grid py-16 md:py-20 items-center px-4 md:px-0">
              <div className="hidden md:block col-span-1 text-[10px] font-black text-zinc-600 uppercase tracking-widest group-hover:text-orange-400 transition-colors">
                {post.date}
              </div>
              <div className="col-span-12 md:col-span-7">
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tighter group-hover:translate-x-4 transition-transform duration-700 ease-in-out">
                  {post.title}
                </h3>
              </div>
              <div className="hidden md:block col-span-2 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
                {post.category}
              </div>
              <div className="col-span-12 md:col-span-2 flex justify-end mt-8 md:mt-0">
                <div className="w-20 h-20 rounded-full border border-zinc-800 flex items-center justify-center group-hover:bg-[#ff4d00] group-hover:border-[#ff4d00] transition-all duration-700 rotate-0 group-hover:rotate-45">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Writing;
