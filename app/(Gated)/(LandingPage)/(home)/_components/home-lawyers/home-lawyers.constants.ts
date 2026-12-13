import { AccountStatus } from '@/lib/enums';
import { SITE_HREFS } from '../../../_components/site-links/site-links.constants';

export const LAWYERS_QUERY = { page: 1, limit: 24, accountStatus: AccountStatus.ACTIVE };

export const LAWYERS_SHOWN = 8;

export const LAWYERS_HREF = SITE_HREFS.lawyers;

export const LAWYER_SIGN_UP_HREF = '/auth/sign-up?role=lawyer';

