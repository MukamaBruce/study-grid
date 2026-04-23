import { motion } from 'motion/react';
import { StatCard } from '../components/StatCard';
import { CircularGauge } from '../components/CircularGauge';
import { TileComponent } from '../components/TileComponent';
import { Zap, Footprints, Activity, TrendingUp } from 'lucide-react';

export function DesignSystem() {
  return (
    <div className="p-8 space-y-12">
      <div>
        <h1 className="text-4xl text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
          DESIGN SYSTEM
        </h1>
        <p className="text-[#A1A1AA]">
          Nexus Grid component library and style guide
        </p>
      </div>

      {/* Colors */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          COLOR PALETTE
        </h2>
        <div className="grid grid-cols-6 gap-4">
          {[
            { name: 'Obsidian Black', color: '#0A0A0B' },
            { name: 'Surface', color: '#121214' },
            { name: 'Electric Blue', color: '#3B82F6' },
            { name: 'Gold', color: '#D4AF37' },
            { name: 'White', color: '#FFFFFF' },
            { name: 'Muted Gray', color: '#A1A1AA' },
          ].map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ scale: 1.05 }}
              className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-4"
            >
              <div
                className="w-full h-24 rounded-lg mb-3"
                style={{ backgroundColor: item.color }}
              />
              <p className="text-sm text-white">{item.name}</p>
              <p className="text-xs text-[#A1A1AA] font-mono">{item.color}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          TYPOGRAPHY
        </h2>
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6 space-y-4">
          <div>
            <p className="text-xs text-[#A1A1AA] mb-2">Heading - Orbitron Bold</p>
            <h1 className="text-4xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              NEXUS GRID ENERGY DASHBOARD
            </h1>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA] mb-2">Body - Inter Regular</p>
            <p className="text-base text-white" style={{ fontFamily: 'var(--font-body)' }}>
              The quick brown fox jumps over the lazy dog. 0123456789
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA] mb-2">Monospace - Metrics</p>
            <p className="text-2xl text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
              12,847 kWh
            </p>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          STAT CARDS
        </h2>
        <div className="grid grid-cols-4 gap-6">
          <StatCard
            title="Default Variant"
            value="12,847"
            unit="kWh"
            icon={Zap}
            trend={{ value: 12.5, isPositive: true }}
            variant="default"
          />
          <StatCard
            title="Success Variant"
            value="96.2"
            unit="%"
            icon={Activity}
            trend={{ value: 2.1, isPositive: true }}
            variant="success"
          />
          <StatCard
            title="Warning Variant"
            value="1,847"
            unit="W"
            icon={TrendingUp}
            trend={{ value: 5.3, isPositive: false }}
            variant="warning"
          />
          <StatCard
            title="Danger Variant"
            value="3"
            unit="alerts"
            icon={Footprints}
            variant="danger"
          />
        </div>
      </section>

      {/* Circular Gauges */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          CIRCULAR GAUGES
        </h2>
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6">
          <div className="flex items-center justify-around">
            <CircularGauge value={96} max={100} label="Health" unit="%" />
            <CircularGauge value={24} max={26} label="Walkways" unit="units" size={140} />
            <CircularGauge value={85} max={100} label="Efficiency" unit="%" />
          </div>
        </div>
      </section>

      {/* Tiles */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          TILE COMPONENTS
        </h2>
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <TileComponent id="T1" status="excellent" output={95} />
            <span className="text-sm text-[#A1A1AA]">Excellent</span>
            
            <TileComponent id="T2" status="good" output={80} />
            <span className="text-sm text-[#A1A1AA]">Good</span>
            
            <TileComponent id="T3" status="warning" output={60} />
            <span className="text-sm text-[#A1A1AA]">Warning</span>
            
            <TileComponent id="T4" status="critical" output={30} />
            <span className="text-sm text-[#A1A1AA]">Critical</span>
            
            <TileComponent id="T5" status="offline" output={0} />
            <span className="text-sm text-[#A1A1AA]">Offline</span>
          </div>

          <div className="grid grid-cols-16 gap-1">
            {Array.from({ length: 64 }, (_, i) => (
              <TileComponent
                key={i}
                id={`T${i + 1}`}
                status={['excellent', 'good', 'warning'][Math.floor(Math.random() * 3)] as any}
                output={Math.floor(Math.random() * 100)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          BUTTONS
        </h2>
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6">
          <div className="flex flex-wrap items-center gap-4">
            <button className="px-6 py-3 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors">
              Primary Button
            </button>
            <button className="px-6 py-3 bg-[#121214] border border-[#3B82F6]/20 hover:bg-[#1A1A1C] text-white rounded-lg transition-colors">
              Secondary Button
            </button>
            <button className="px-6 py-3 bg-[#1A1A1C] text-[#A1A1AA] rounded-lg cursor-not-allowed" disabled>
              Disabled Button
            </button>
            <button className="px-6 py-3 bg-red-500 hover:bg-red-500/80 text-white rounded-lg transition-colors">
              Danger Button
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-[#3B82F6] to-[#D4AF37] hover:opacity-80 text-white rounded-lg transition-opacity">
              Gradient Button
            </button>
          </div>
        </div>
      </section>

      {/* Spacing */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          SPACING SYSTEM
        </h2>
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6 space-y-4">
          <p className="text-[#A1A1AA] mb-4">8px grid system (0.5rem increments)</p>
          {[8, 16, 24, 32, 40, 48].map((size) => (
            <div key={size} className="flex items-center gap-4">
              <div
                className="bg-[#3B82F6] h-8 rounded"
                style={{ width: `${size}px` }}
              />
              <span className="text-sm text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                {size}px
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section>
        <h2 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          BORDER RADIUS
        </h2>
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-[#3B82F6] h-24 rounded" style={{ borderRadius: '4px' }}>
              <p className="text-white text-center pt-8">4px</p>
            </div>
            <div className="bg-[#3B82F6] h-24 rounded-lg">
              <p className="text-white text-center pt-8">8px</p>
            </div>
            <div className="bg-[#3B82F6] h-24 rounded-xl">
              <p className="text-white text-center pt-8">12px</p>
            </div>
            <div className="bg-[#3B82F6] h-24 rounded-full">
              <p className="text-white text-center pt-8">Full</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
