import React from 'react';
import { Activity, ShieldCheck, Zap, Award, Network, Users, Layers, Terminal, Sparkles } from 'lucide-react';
import { candidateProfile } from '@/data/profile';
import { impactMetrics } from '@/data/metrics';
import type { MetricIconType } from '@/types/portfolio';
import { Card } from '@/Components/common/Card';
import { SectionHeader } from '@/Components/common/SectionHeader';
export const About: React.FC = () => {
    const getMetricIcon = (iconName: MetricIconType) => {
        switch (iconName) {
            case 'Layers': return <Layers size={20}/>;
            case 'Network': return <Network size={20}/>;
            case 'Users': return <Users size={20}/>;
            case 'Activity':
                return <Activity size={20} className="text-cream"/>;
            case 'Zap':
                return <Zap size={20} className="text-cream-hi"/>;
            case 'ShieldCheck':
                return <ShieldCheck size={20} className="text-cream"/>;
            case 'TrendingUp':
                return <Award size={20} className="text-cream"/>;
        }
    };
    const coreFocusAreas = [
        {
            icon: <Layers size={18} className="text-cream shrink-0"/>,
            title: 'Fault-Tolerant Distributed Architecture',
            description: 'Designing resilient event-driven pipelines, Kafka streams, and multi-region database sharding built for horizontal scale.'
        },
        {
            icon: <Zap size={18} className="text-cream-hi shrink-0"/>,
            title: 'Precision Web & Edge Performance',
            description: 'Engineering sub-second LCP, zero layout shifts, strict TypeScript contracts, and modern React platforms.'
        },
        {
            icon: <Terminal size={18} className="text-cream shrink-0"/>,
            title: 'Engineering Leadership & RFC Rigor',
            description: 'Driving Architecture Decision Records (ADRs), fostering blameless post-mortem cultures, and mentoring high-output teams.'
        }
    ];
    return (<section id="about" className="py-20 sm:py-28 relative scroll-mt-20">
      
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cream/5 blur-3xl pointer-events-none -z-10 rounded-full" aria-hidden="true"/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader tag="Background & Engineering Philosophy" tagIcon={<Sparkles size={13}/>} title="About Me." subtitle="Bridging resilient backend infrastructure with world-class frontend engineering to solve mission-critical scaling challenges." align="center" className="max-w-3xl mb-16"/>

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          <div className="lg:col-span-7 bg-surface border border-line rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-ink mb-4 tracking-tight">
              Engineering with Obsession for Scale & Reliability
            </h3>
            <div className="space-y-4 text-ink-2 text-sm sm:text-base leading-relaxed">
              <p>
                Hello! I'm <strong className="text-ink font-semibold">{candidateProfile.name}</strong>, a Senior Software Engineer with over 7 years of deep experience architecting distributed cloud systems, high-concurrency microservices, and modern web applications.
              </p>
              <p>
                My engineering ethos centers on building software that remains uncompromisingly reliable when traffic surges 100x. I specialize in diagnosing hard-to-catch distributed bottlenecks—whether optimizing database write amplification, tuning Kafka consumer groups, or pruning JavaScript execution budgets for sub-50ms P99 responses.
              </p>
              <p>
                Beyond code, I believe exceptional engineering is an organizational superpower. I actively drive architectural consensus through RFCs and ADRs, establish blameless post-mortem practices, and mentor engineers to think critically about trade-offs in distributed CAP theorem realities.
              </p>
            </div>

            
            <div className="mt-6 pt-6 border-t border-line flex flex-wrap gap-4 text-xs font-mono text-ink-3">
              <div className="flex items-center gap-1.5">
                <span className="text-ink-3">Location:</span>
                <span className="text-ink">{candidateProfile.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-ink-3">Target Roles:</span>
                <span className="text-cream font-semibold">Senior / Staff SWE</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-ink-3">Focus:</span>
                <span className="text-ink">Distributed Systems & Web Perf</span>
              </div>
            </div>
          </div>

          
          <div className="lg:col-span-5 flex flex-col gap-4">
            {coreFocusAreas.map((area, idx) => (<div key={idx} className="bg-surface border border-line rounded-xl p-5 hover:border-cream/40 hover:bg-surface-2 transition-all duration-200 group">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-surface-2 border border-line group-hover:border-cream/40 transition-colors">
                    {area.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-ink mb-1 tracking-tight">
                      {area.title}
                    </h4>
                    <p className="text-xs text-ink-2 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>))}
          </div>
        </div>

        
        <div>
          <div className="text-center mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
              Production-Proven Engineering Impact
            </h3>
            <p className="text-xs sm:text-sm text-ink-3 mt-1">
              Real-world telemetry metrics achieved across multi-region production clusters.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {impactMetrics.map((metric) => (<Card key={metric.id} className="p-6 flex flex-col justify-between hover:border-cream/50 transition-all bg-surface border-line">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-lg bg-surface-2 border border-line">
                      {getMetricIcon(metric.icon)}
                    </div>
                    {metric.change && (<span className="font-mono text-xs font-semibold text-cream bg-cream/10 border border-cream/25 px-2 py-0.5 rounded-full">
                        {metric.change}
                      </span>)}
                  </div>

                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink mb-1 font-mono">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-ink-2 mb-2">
                    {metric.label}
                  </div>
                </div>

                <p className="text-xs text-ink-3 leading-relaxed mt-2">
                  {metric.subtext}
                </p>
              </Card>))}
          </div>
        </div>
      </div>
    </section>);
};

export default About;