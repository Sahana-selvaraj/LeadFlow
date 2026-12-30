export const leads = [
  { id: 1, company: 'Northstar Components', email: 'procurement@northstar.co', phone: '+1 (312) 555-0184', location: 'Chicago, Illinois', country: 'United States', state: 'Illinois', city: 'Chicago', source: 'Company websites', products: ['industrial valves', 'components', 'manufacturing supplies'], category: 'Verified buyer', validation: 'Valid', initials: 'NC', color: 'blue' },
  { id: 2, company: 'Meridian Industrial', email: 'sourcing@meridianind.com', phone: '+44 20 7946 0281', location: 'London, United Kingdom', country: 'United Kingdom', state: 'Greater London', city: 'London', source: 'Trade directories', products: ['industrial equipment', 'valves', 'supplier parts'], category: 'Distributor', validation: 'Valid', initials: 'MI', color: 'purple' },
  { id: 3, company: 'Atlas Supply Group', email: 'hello@atlassupply.io', phone: '+1 (415) 555-0136', location: 'San Francisco, California', country: 'United States', state: 'California', city: 'San Francisco', source: 'LinkedIn profiles', products: ['electronics', 'industrial components', 'automation'], category: 'Verified buyer', validation: 'Valid', initials: 'AS', color: 'orange' },
  { id: 4, company: 'Evergreen Materials', email: 'buying@evergreenmat.com', phone: '+61 2 5550 0192', location: 'Sydney, Australia', country: 'Australia', state: 'New South Wales', city: 'Sydney', source: 'Company websites', products: ['organic cotton', 'sustainable materials', 'textiles'], category: 'Manufacturer', validation: 'Review', initials: 'EM', color: 'green' },
  { id: 5, company: 'Vertex Trade Partners', email: 'trade@vertexpartners.net', phone: '+49 30 5557 0134', location: 'Berlin, Germany', country: 'Germany', state: 'Berlin', city: 'Berlin', source: 'Trade directories', products: ['fasteners', 'machine components', 'industrial supplies'], category: 'Verified buyer', validation: 'Valid', initials: 'VT', color: 'pink' },
  { id: 6, company: 'Brightline Wholesale', email: 'team@brightlinewholesale.com', phone: '+1 (212) 555-0198', location: 'New York, New York', country: 'United States', state: 'New York', city: 'New York', source: 'Supplier network', products: ['packaging', 'electronics', 'wholesale supplies'], category: 'Distributor', validation: 'Invalid', initials: 'BW', color: 'teal' },
];

export const locations = [
  { name: 'United States', leads: 412, fill: '#3f8cff' }, { name: 'United Kingdom', leads: 286, fill: '#a78bfa' },
  { name: 'Germany', leads: 198, fill: '#8372d7' }, { name: 'Australia', leads: 146, fill: '#738097' }, { name: 'Other', leads: 91, fill: '#50596b' },
];

export const dashboardPeriods = {
  'Last 30 days': {
    leads: '2,847', valid: '2,194', buyers: '1,386', sent: '4,291', growth: ['12.8%', '8.2%', '18.4%', '4.3%'],
    locations: [412, 286, 198, 146, 91],
  },
  'Last 1 month': {
    leads: '2,931', valid: '2,248', buyers: '1,421', sent: '4,406', growth: ['13.4%', '8.8%', '19.1%', '5.1%'],
    locations: [428, 294, 205, 151, 96],
  },
  'Last 3 months': {
    leads: '7,624', valid: '5,983', buyers: '3,819', sent: '11,846', growth: ['16.2%', '11.4%', '21.7%', '9.8%'],
    locations: [1284, 908, 612, 431, 276],
  },
  'Last 6 months': {
    leads: '14,382', valid: '11,207', buyers: '7,166', sent: '22,914', growth: ['19.7%', '14.1%', '24.8%', '12.6%'],
    locations: [2421, 1735, 1194, 846, 521],
  },
  'Last 1 year': {
    leads: '28,416', valid: '22,107', buyers: '14,392', sent: '46,831', growth: ['24.6%', '18.9%', '29.3%', '16.2%'],
    locations: [4762, 3421, 2398, 1680, 1043],
  },
};

export const activity = [
  { title: 'New leads imported', detail: 'Industrial equipment · 34 contacts', time: '12 min ago', icon: 'download', tone: 'blue' },
  { title: 'Campaign delivered', detail: 'Q3 Supplier Introduction · 128 sent', time: '1 hr ago', icon: 'send', tone: 'green' },
  { title: 'Email validation complete', detail: '42 addresses checked · 38 valid', time: '3 hrs ago', icon: 'check', tone: 'purple' },
  { title: 'Buyer segment updated', detail: 'Verified manufacturers · 16 added', time: 'Yesterday', icon: 'users', tone: 'orange' },
];

export const history = [
  { id: 1, company: 'Northstar Components', email: 'procurement@northstar.co', date: 'Oct 24, 2024', campaign: 'Q3 Supplier Introduction', status: 'Delivered', initials: 'NC', color: 'blue' },
  { id: 2, company: 'Meridian Industrial', email: 'sourcing@meridianind.com', date: 'Oct 24, 2024', campaign: 'Q3 Supplier Introduction', status: 'Opened', initials: 'MI', color: 'purple' },
  { id: 3, company: 'Atlas Supply Group', email: 'hello@atlassupply.io', date: 'Oct 23, 2024', campaign: 'New Product Announcement', status: 'Delivered', initials: 'AS', color: 'orange' },
  { id: 4, company: 'Evergreen Materials', email: 'buying@evergreenmat.com', date: 'Oct 22, 2024', campaign: 'Q3 Supplier Introduction', status: 'Bounced', initials: 'EM', color: 'green' },
  { id: 5, company: 'Vertex Trade Partners', email: 'trade@vertexpartners.net', date: 'Oct 21, 2024', campaign: 'Fall Catalog 2024', status: 'Opened', initials: 'VT', color: 'pink' },
];
