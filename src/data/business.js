export const business = { phone: '920 558 6206', tel: '+19205586206', email: 'adanmendoza78@icloud.com' }
export const landscaping = ['Lawn care', 'Hedge trimming', 'Landscape design']
export const junk = ['Roofing debris', 'Garage cleanouts', 'Eviction junk', 'Construction debris']

export const services = [
  { title: 'Roofing Debris', img: '/slides/roofing.jpg', text: 'Old shingles, wood and roofing waste gathered, loaded and hauled away, so your yard and driveway are clear.' },
  { title: 'Garage Cleanouts', img: '/slides/garage.jpg', text: 'Boxes, old furniture and clutter removed, so you get your garage space back.' },
  { title: 'Eviction Junk', img: '/slides/eviction.jpg', text: 'Furniture, mattresses and bags left behind in a rental, cleared so the unit can be readied again.' },
  { title: 'Construction Debris', img: '/slides/construction.jpg', text: 'Wood, drywall and jobsite waste removed to keep your project site safe and tidy.' },
]

const more = {
  'Roofing Debris': ['roofing', ['Old shingle and underlayment removal from the ground', 'Wood, flashing and packaging pickup', 'Trailer loading and haul-away', 'Nail sweep and final yard cleanup']],
  'Garage Cleanouts': ['garage', ['Old furniture and appliance removal', 'Boxes and clutter clearing', 'Keep, donate and dispose sorting', 'Floor sweep after loading']],
  'Eviction Junk': ['eviction', ['Full unit cleanouts for landlords', 'Mattress and furniture removal', 'Bagged trash pickup', 'Final walkthrough of the space']],
  'Construction Debris': ['construction', ['Drywall, lumber and tile removal', 'Renovation waste pickup', 'Jobsite sweeping', 'One-time or repeat hauls']],
}
services.forEach((s) => { [s.slug, s.items] = more[s.title] })
