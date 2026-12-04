import React from 'react';
import './Countdown.css';

// Time left until `ms`, split into days, hours, minutes and seconds.
function countdownParts(ms: number): [string, string][] {
	const total = Math.max(0, Math.floor(ms / 1000));
	const pad = (n: number) => String(n).padStart(2, '0');
	return [
		[String(Math.floor(total / 86400)), 'days'],
		[pad(Math.floor((total % 86400) / 3600)), 'hrs'],
		[pad(Math.floor((total % 3600) / 60)), 'min'],
		[pad(total % 60), 'sec'],
	];
}

export default function Countdown({ ms }: { ms: number }) {
	const parts = countdownParts(ms);
	return (
		<span className="countdown" role="timer" aria-live="off" aria-label={`In ${parts.map(([v, u]) => `${v} ${u}`).join(' ')}`}>
			{parts.map(([value, unit], i) => (
				<React.Fragment key={unit}>
					{i > 0 && <span className="countdown-sep" aria-hidden="true">:</span>}
					<span className="countdown-unit" aria-hidden="true">
						<span className="countdown-value">{value}</span>
						<span className="countdown-label">{unit}</span>
					</span>
				</React.Fragment>
			))}
		</span>
	);
}
