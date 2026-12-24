"use client";

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useViewMode } from '../../lib/viewMode';
import { HumanView } from './HumanView';
import { AgentView } from '../agent/AgentView';

export function LandingApp() {
  const [mode] = useViewMode();
  const reduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      {mode === 'agent' ? (
        <motion.div
          key="agent-view"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6, filter: 'blur(4px)' }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <AgentView />
        </motion.div>
      ) : (
        <motion.div
          key="human-view"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6, filter: 'blur(4px)' }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <HumanView />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
