import React from 'react';
import { STACK_BADGES } from '../data/homeContent';
import { StackBadge } from './ShowcaseIcons';

export function PartnersMarquee() {
  return (
    <section className="ptk" aria-label="Open stack primitives">
      <p className="ptk__line">
        Composable by design. <span className="ptk__accent">Built for open stacks.</span>
      </p>
      <div className="ptk__marquee">
        <div className="ptk__track">
          <ul className="ptk__group">
            {STACK_BADGES.map((logo, idx) => (
              <li key={`a-${idx}`} className="ptk__item">
                <StackBadge badge={logo} />
              </li>
            ))}
          </ul>
          <ul className="ptk__group" aria-hidden="true">
            {STACK_BADGES.map((logo, idx) => (
              <li key={`b-${idx}`} className="ptk__item">
                <StackBadge badge={logo} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
