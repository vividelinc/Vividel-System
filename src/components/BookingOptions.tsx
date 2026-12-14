import { Link } from 'react-router-dom';
import { CalendarCheck, PhoneCall } from 'lucide-react';
import { Button } from './ui/Button';
import { BOOKING_PATH, DISCOVERY_CALL_URL } from '../data/siteContent';

// Side-by-side choice between the two ways to work with us, so visitors
// can pick the path that matches how ready they are.
export function BookingOptions() {
  return (
    <div className="grid gap-5 text-left md:grid-cols-2">
      <div className="flex flex-col rounded-[1.5rem] border border-accent bg-surface-1 p-6 shadow-elevation-2">
        <CalendarCheck className="h-6 w-6 text-rust" />
        <h3 className="mt-4 text-xl font-semibold text-on-surface">Book directly</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-on-surface-variant">
          Know what you need? Pick your service, date, location and budget, and we'll send your contract by email.
        </p>
        <div className="mt-6">
          <Link to={BOOKING_PATH}>
            <Button variant="accent" size="lg">
              Book Now
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col rounded-[1.5rem] border border-outline bg-surface-1 p-6 shadow-elevation-2">
        <PhoneCall className="h-6 w-6 text-primary" />
        <h3 className="mt-4 text-xl font-semibold text-on-surface">Talk it through first</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-on-surface-variant">
          Still shaping the brief? Book a 30-minute discovery call and we'll plan coverage, scope and pricing together.
        </p>
        <div className="mt-6">
          <a href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">
            <Button variant="primary" size="lg">
              Book a Discovery Call
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
