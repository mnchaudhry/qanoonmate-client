import { Check, Minus } from 'lucide-react';
import type { CompareValue } from '../../pricing-page.types';

const CompareCell = ({ value }: { value: CompareValue }) => (
  <td className="px-6 py-4 text-center text-base text-foreground">
    {value === true ? <Check aria-label="Included" className="mx-auto h-5 w-5 text-primary" /> : null}
    {value === false ? <Minus aria-label="Not included" className="mx-auto h-4 w-4 text-muted-foreground" /> : null}
    {typeof value === 'string' ? value : null}
  </td>
);

export default CompareCell;
