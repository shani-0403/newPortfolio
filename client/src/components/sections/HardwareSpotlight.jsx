import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Radio, Zap, BatteryCharging, Wrench, CheckCircle2, ShieldAlert, Award } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useEffects';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function HardwareSpotlight() {
  const ref = useScrollReveal();

  const hardwareComponents = [
    {
      name: "Arduino Microcontroller",
      role: "Central Processing & Logic Core",
      icon: Cpu,
      desc: "Executes C/C++ firmware loop handling real-time UART serial communication and motor PWM switching.",
      color: "#06b6d4"
    },
    {
      name: "HC-05 Bluetooth Module",
      role: "Wireless Telemetry & Command Link",
      icon: Radio,
      desc: "Receives wireless directional command packets (Forward, Backward, Left, Right, Stop) with low-latency response.",
      color: "#8b5cf6"
    },
    {
      name: "L298N Dual H-Bridge Motor Driver",
      role: "High-Current DC Motor Actuation",
      icon: Zap,
      desc: "Isolates microcontroller logic from inductive loads, driving high-torque bidirectional DC motors with variable speed.",
      color: "#10b981"
    },
    {
      name: "DC Gear Motors & Power Unit",
      role: "Chassis Propulsion & Power Distribution",
      icon: BatteryCharging,
      desc: "Dual high-torque gear motors powered via dedicated DC battery pack with unified ground reference wiring.",
      color: "#f59e0b"
    }
  ];

  return (
    <section id="hardware-feature" className="py-28 md:py-36 relative overflow-hidden bg-gradient-to-b from-transparent via-bg-card/30 to-transparent">
      <div className="container-main">
        <SectionHeading
          label="ECE279 Coursework Feature"
          title="Hardware Robotics Spotlight"
          subtitle="In-depth breakdown of the Bluetooth Controlled Remote Car designed, built, and tested by Shani Chauhan."
        />

        {/* Hero Card of the Hardware Build */}
        <div ref={ref} className="reveal mb-16">
          <Card className="p-8 md:p-12 border border-accent-cyan/30 bg-bg-card/90 shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Left Image & Status (5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="relative rounded-2xl overflow-hidden border-2 border-accent-cyan/40 shadow-2xl group bg-slate-950">
                  <img
                    src="/images/bluetooth_car.jpg"
                    alt="Bluetooth Controlled Remote Car"
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg glass text-xs font-mono font-bold text-accent-cyan border border-accent-cyan/30">
                      ECE279 Academic Project
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-accent-emerald/90 text-slate-950 text-xs font-bold flex items-center gap-1 shadow">
                      <CheckCircle2 size={13} /> Fully Operational
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass border border-border/80 text-xs text-text-secondary leading-relaxed">
                  <strong className="text-text-primary block mb-1">Testing & Troubleshooting Scope:</strong>
                  Verified motor polarity matching, PWM speed calibration, Baud rate synchronization (9600 bps), and chassis weight balance.
                </div>
              </div>

              {/* Right Specifications & CV Bullets (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="text-xs font-mono text-accent-cyan uppercase tracking-wider mb-1 font-semibold">
                    April 2026 · Embedded Systems & Robotics
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-text-primary mb-3">
                    Bluetooth Controlled Remote Car
                  </h3>
                  <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                    Designed and assembled a wireless remote-controlled vehicle from scratch using Arduino, HC-05 Bluetooth transceiver, L298N dual H-bridge motor driver, DC motors, and autonomous battery power distribution.
                  </p>
                </div>

                {/* CV Exact Verified Bullet Points */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-bg-primary/60 border border-border flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-accent-cyan shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-text-secondary">
                      <strong className="text-text-primary">System Design & Assembly:</strong> Integrated all hardware components including Arduino board, Bluetooth module, motor driver, DC motors, and power chassis to build a functional robotic vehicle.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-bg-primary/60 border border-border flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-accent-cyan shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-text-secondary">
                      <strong className="text-text-primary">Firmware Control Logic:</strong> Programmed Arduino to receive wireless Bluetooth character streams and execute control logic for forward, backward, left, right, and braking maneuvers with smooth response.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-bg-primary/60 border border-border flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-accent-cyan shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-text-secondary">
                      <strong className="text-text-primary">Hardware Integration & Debugging:</strong> Completed complete circuit wiring, conducted voltage level testing, resolved wiring noise, and performed troubleshooting.
                    </p>
                  </div>
                </div>

                {/* Tech Pills */}
                <div>
                  <div className="text-xs font-mono uppercase text-text-muted mb-2 font-bold">Key Technologies</div>
                  <div className="flex flex-wrap gap-2">
                    {["Arduino", "HC-05 Bluetooth", "C/C++", "L298N Motor Driver", "DC Motors", "Circuit Wiring", "UART Serial"].map(t => (
                      <span key={t} className="px-3 py-1 rounded-lg text-xs font-semibold bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/25">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* 4 Hardware Subsystem Breakdown Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hardwareComponents.map((comp, idx) => {
            const Icon = comp.icon;
            return (
              <Card key={comp.name} className="p-6 border border-border hover:border-accent-cyan/40 transition-all flex flex-col justify-between bg-bg-card/75">
                <div>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${comp.color}15`, color: comp.color, border: `1px solid ${comp.color}30` }}
                  >
                    <Icon size={22} />
                  </div>
                  <h4 className="font-display font-bold text-base text-text-primary mb-1">
                    {comp.name}
                  </h4>
                  <div className="text-[11px] font-mono text-accent-cyan mb-3 font-semibold">
                    {comp.role}
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {comp.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
