"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import GiftCard from "@/components/registry/GiftCard";

export default function RegistryPreview({
  gifts,
}: {
  gifts: any[];
}) {
  return (
    <section className="bg-cream py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-muted text-[11px] tracking-[0.2em] uppercase mb-4">
            A little something from our list
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {gifts?.map((gift, i) => (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
              }}
            >
              <GiftCard
                gift={gift}
                preview={true}
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/registry"
            className="inline-block border border-gold text-gold px-10 py-[14px] font-body text-sm tracking-[0.08em] hover:bg-gold hover:text-cream transition-colors duration-300"
          >
            See the Full Registry →
          </Link>
        </div>
      </div>
    </section>
  );
}