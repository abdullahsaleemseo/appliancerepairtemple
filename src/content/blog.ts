import { phoneDisplay } from '@/config/site';
import type { Post } from './types';

export const posts: Post[] = [
  {
    slug: 'refrigerator-leaking-water',
    image: '/images/blog/refrigerator-leaking-water.webp',
    title: 'Refrigerator Leaking Water? Find Where the Water Is, and You Have the Cause',
    metaTitle: 'Refrigerator Leaking Water? Find the Source Fast | Temple TX',
    metaDescription: `Water under the fridge, under the crisper drawers or ice in the freezer bottom? Each spot points to a different cause. Find yours and fix it safely. ${phoneDisplay}.`,
    excerpt:
      'Where the water shows up tells you most of what you need to know. Inside under the crisper drawers is almost always a clogged defrost drain; at the back it is usually the water line or drain pan; at the front it is often the door seal or the dispenser. Start with the map, then follow the fix.',
    published: '2026-11-21',
    updated: '2026-11-21',
    service: 'refrigerator',
    sections: [
      {
        id: 'quick-answer',
        heading: 'Why is my refrigerator leaking water?',
        answer:
          'The most common cause is a clogged or frozen defrost drain, which sends melt water into the fridge or onto the floor instead of the drain pan. Next come a leaking water supply line or inlet valve, a loose or wrong water filter, a cracked drain pan and a refrigerator that is not tilted back enough to drain.',
        paragraphs: [
          'Every frost-free refrigerator melts the frost off its cooling coil a few times a day. That water runs down a small drain at the back of the freezer into a shallow pan under the refrigerator, where it evaporates. Refrigerators with an ice maker or water dispenser also have a water line running to them under pressure. A leak almost always comes from one of those two systems.',
          'The good news is that the location of the water separates them. Melt water from the defrost system shows up inside the refrigerator or freezer, or under the front. Supply water leaks at the back or from the door. Find where the water is first, and most of the diagnosis is done.',
        ],
      },
      {
        id: 'find-the-source',
        heading: 'Step one: find exactly where the water comes from',
        steps: [
          {
            title: 'Dry everything',
            text: 'Wipe up the puddle and dry the floor around the refrigerator, the bottom of the fresh-food section and the freezer floor.',
          },
          {
            title: 'Lay down paper towels',
            text: 'Put dry paper towels on the floor in front of the refrigerator, along both sides and as far under the back as you can reach. Put another under the crisper drawers.',
          },
          {
            title: 'Wait a few hours',
            text: 'Leave it alone for a few hours, or overnight. Then check which towels are wet. The wettest towel sits closest to the source.',
          },
          {
            title: 'Note when it happens',
            text: 'A leak right after you use the dispenser points to the water system. A slow puddle that appears every day on its own points to the defrost drain or drain pan.',
          },
        ],
      },
      {
        id: 'leak-map',
        heading: 'The leak map: where the water is and what it means',
        table: {
          caption: 'Refrigerator leak locations and their usual causes',
          head: ['Where the water is', 'Most likely cause', 'Who fixes it'],
          rows: [
            ['Under the crisper drawers, inside the fridge', 'Clogged defrost drain', 'You, often'],
            ['Ice sheet on the freezer floor, under the bottom basket', 'Frozen defrost drain', 'You, then a technician if it returns'],
            ['Floor at the front, slow daily puddle', 'Drain pan overflowing or cracked, or the fridge tilted forward', 'Leveling: you. Pan: a technician'],
            ['Floor at the back, behind the fridge', 'Water supply line, its fitting or the inlet valve', 'Line fitting: you. Valve: a technician'],
            ['Drips from the dispenser or the filter housing', 'Filter not seated, wrong filter, or cracked housing', 'You, usually'],
            ['Water under the ice bin or on the freezer floor near the ice maker', 'Ice maker fill tube or water valve', 'A technician'],
            ['Beads of water on the outside of the doors', 'Condensation from humid air or a worn gasket', 'You, usually'],
          ],
        },
      },
      {
        id: 'defrost-drain',
        heading: 'Clearing a clogged defrost drain',
        alert: {
          title: 'Water near the outlet?',
          text: 'If water has reached the outlet or the power cord, do not touch it. Switch off the refrigerator’s breaker from a dry spot first, then clean up.',
        },
        paragraphs: [
          'A clogged defrost drain is the leak most homeowners can fix. Food crumbs, a bit of debris or ice block the small drain hole, and the melt water backs up. It then freezes into a sheet on the freezer floor, drips into the fresh-food section under the crisper drawers or runs out under the front. GE describes the giveaway as ice under the bottom freezer basket together with a puddle on the floor.',
          'Where the drain is depends on the model. Whirlpool notes it is usually at the bottom back of the freezer, sometimes behind a removable panel; on many top-freezer models it is a small hole on the floor of the fresh-food section, under the crisper drawers. Check the owner’s manual for yours before you start.',
        ],
        list: [
          'Unplug the refrigerator and move perishable food to a cooler.',
          'Remove the bins or shelves in the way and find the drain opening.',
          'If ice blocks it, let the freezer warm with the door open and towels down, or melt the ice with warm water from a turkey baster. Do not chip at it with a knife or screwdriver; the coil and tubing behind it are easy to puncture.',
          'Flush the drain with warm water from the baster until it runs freely into the pan below. A long, flexible pipe cleaner can clear a soft clog.',
          'Dry everything, put the shelves back and plug the refrigerator in.',
        ],
        after: [
          'If the drain freezes again within a few days or weeks, the clog was a symptom, not the cause. A failed defrost heater, a defrost thermostat or a missing drain heater can let the drain refreeze, and those parts need a technician.',
        ],
      },
      {
        id: 'level',
        heading: 'Tilt it back: why leveling stops leaks',
        paragraphs: [
          'A refrigerator should not be perfectly level. Samsung explains that the front should sit slightly higher than the back, so melt water flows to the drain and the doors swing closed on their own. A refrigerator tilted forward can let water run out under the front and keep the doors from sealing.',
          'Remove the bottom front grille and turn the leveling legs or rollers until the front rises slightly. A quick test: the doors should close by themselves from halfway open. Samsung adds that if the moving wheels still touch the floor, the front is not raised enough.',
          'Refrigerators often get tipped forward when they are pulled out for cleaning or moved for a kitchen remodel. If the leak started after one of those, check the tilt first.',
        ],
      },
      {
        id: 'water-supply',
        heading: 'Leaks from the water line, filter and dispenser',
        paragraphs: [
          'If the towels behind the refrigerator got wet, turn off the water supply valve that feeds it, usually behind the refrigerator or under the kitchen sink. If the leak stops, it is on the water side.',
        ],
        list: [
          'Check the line itself. Thin plastic supply lines crack with age and get pinched when the refrigerator is pushed back. A braided stainless-steel line is a sturdier replacement.',
          'Check the fitting at the back of the refrigerator. A compression fitting that has worked loose drips steadily. Snug it gently; overtightening cracks plastic fittings.',
          'Reseat the water filter. A filter that is not locked fully into place, or a cheap filter that does not fit the housing exactly, can leak inside the fresh-food section. Remove it and reinstall it until it clicks, or try the filter made for your model.',
          'Watch the dispenser. Drips right after dispensing can be trapped water, which is normal in small amounts. A steady drip with the dispenser idle points to the water valve.',
          'Look at the ice maker. Water under the ice bin or a frozen mass on the freezer floor near it usually comes from the ice maker fill tube or water valve. Those fill problems are a job for [ice maker repair](/ice-maker-repair-temple-tx/) if a new filter and a level fridge do not stop them.',
        ],
      },
      {
        id: 'condensation',
        heading: 'Leak or condensation? Central Texas humidity matters',
        paragraphs: [
          'Not every wet spot is a leak. On humid days, warm air meeting the cold door edges leaves beads of water, and in summer in Temple and across Bell County that happens more often. A little moisture that dries quickly is normal.',
          'Heavy sweating that runs down the doors points to two things. First, a door gasket that no longer seals: close the door on a strip of paper and pull; it should drag at every point around the door. Second, some models have an energy-saver setting that turns off small heaters around the doors, which can let condensation form in humid weather. Check the owner’s manual and switch it off during the muggy months if your model has it.',
          'Inside the refrigerator, water droplets on the walls and shelves usually come from warm, uncovered food, a door that was left open or a gasket that leaks, rather than a plumbing problem.',
        ],
      },
      {
        id: 'myths',
        heading: 'Refrigerator leak myths',
        compare: [
          {
            myth: 'A leaking refrigerator means the compressor is failing.',
            fact: 'Compressors do not leak water. Nearly every water leak comes from the defrost drain, the drain pan or the water supply.',
          },
          {
            myth: 'A towel under the refrigerator is a fine long-term fix.',
            fact: 'Hidden water ruins flooring and subfloors and grows mold. Find the source within a day or two.',
          },
          {
            myth: 'Chipping the ice out of the freezer is the fastest fix.',
            fact: 'A knife or screwdriver can puncture the cooling coil, which turns a cheap fix into a sealed system repair. Melt it instead.',
          },
          {
            myth: 'Any water filter that fits will do.',
            fact: 'A filter that does not seal exactly can leak inside the refrigerator. Use the one made for your model.',
          },
        ],
      },
      {
        id: 'repair-or-replace',
        heading: 'Is a leaking refrigerator worth fixing?',
        paragraphs: [
          'Almost always. Defrost drains, drain pans, water lines, filters, inlet valves and gaskets are among the least expensive refrigerator repairs. The answer changes only when the leak comes with a cooling problem on an old refrigerator, for example a failed defrost system on a unit past about 12 to 15 years old that is also running warm. Then compare the repair with a new refrigerator.',
          'The repair cost estimator on this site compares a likely repair against a new unit based on age and type.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When to call a technician',
        paragraphs: [
          'Call when the defrost drain keeps freezing after you clear it; when water keeps coming after the supply valve is off; when the leak comes from the inlet valve, the ice maker or inside the door; when the drain pan is cracked; or when the refrigerator is also warming up. Defrost heaters, thermostats, valves and pans all sit behind panels near wiring.',
          'Call right away if water is spreading toward outlets or under cabinets, or if the floor is starting to swell. Water damage gets more expensive by the hour.',
        ],
        after: [
          'Before you call, note the brand, the model number from the label inside the fresh-food section, where the water shows up from the leak map above, and whether the refrigerator is cooling normally.',
        ],
      },
    ],
    safety:
      'If water has reached an outlet or cord, switch off the refrigerator’s breaker from a dry spot before touching anything. Unplug the refrigerator before clearing a drain or removing panels, never chip ice with a sharp tool, and turn off the water supply before loosening any fitting.',
    faqs: [
      {
        q: 'Why is there water under my refrigerator?',
        a: 'Most often the defrost drain is clogged or the drain pan is overflowing or cracked. If the water is at the back, check the water supply line and its fitting. A refrigerator tilted forward can also send water out the front.',
      },
      {
        q: 'Why is water collecting under the crisper drawers?',
        a: 'That is the classic sign of a clogged defrost drain. Melt water that should flow to the pan under the refrigerator backs up into the fresh-food section. Clearing the drain with warm water usually fixes it.',
      },
      {
        q: 'Is a leaking refrigerator dangerous?',
        a: 'The water is not dangerous in itself, but it can reach outlets and damage floors. If water is near the outlet or cord, switch off the breaker from a dry spot before cleaning up.',
      },
      {
        q: 'Can a water filter cause a refrigerator to leak?',
        a: 'Yes. A filter that is not locked in place, a cracked housing or a filter that does not fit the model exactly can leak inside the refrigerator. Reinstall it until it clicks or use the filter made for your model.',
      },
      {
        q: 'Why does my freezer have ice on the bottom?',
        a: 'Melt water is not draining. The defrost drain is clogged or frozen, so the water refreezes on the freezer floor. Melt the ice, flush the drain, and call if it comes back.',
      },
      {
        q: 'How do I stop my refrigerator from leaking at the front?',
        a: 'Raise the front slightly with the leveling legs so water flows back to the drain, then check that the drain pan underneath is not cracked or overflowing.',
      },
    ],
    sources: [
      { name: 'GE Appliances: Refrigerator, water on floor', url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=19366' },
      { name: 'GE Appliances: Side-by-side refrigerator, repairing a clogged defrost drain', url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=21865' },
      { name: 'Whirlpool: Why is my refrigerator leaking water?', url: 'https://www.whirlpool.com/blog/kitchen/refrigerator-leaking-water.html' },
      { name: 'Samsung US: Water leaks in a Samsung refrigerator', url: 'https://www.samsung.com/us/support/troubleshooting/TSG01001852' },
      { name: 'Samsung US: Refrigerator leaking water troubleshooting', url: 'https://www.samsung.com/us/support/troubleshoot/TSG10003766/' },
      { name: 'Samsung UK: Fridge freezer leaking water', url: 'https://www.samsung.com/uk/support/home-appliances/what-should-i-do-if-i-suspect-my-samsung-fridge-freezer-is-leaking-water/' },
    ],
  },
  {
    slug: 'washer-not-spinning',
    image: '/images/blog/washer-not-spinning.webp',
    title: 'Washer Not Spinning? Why It Happens, What to Check First and When to Call',
    metaTitle: 'Washer Not Spinning? 8 Causes and What to Check | Temple TX',
    metaDescription: `Washer stops before spin, spins slowly or leaves clothes soaking? Match the pattern, fix an unbalanced load in 3 minutes and read your error code. ${phoneDisplay}.`,
    excerpt:
      'A washer that will not spin is protecting itself more often than it is broken. Water left in the drum, an unbalanced load, a lid or door that will not lock, or too many suds all stop the spin on purpose. This guide shows how to tell those apart from a worn belt, coupler or motor.',
    published: '2026-11-20',
    updated: '2026-11-20',
    service: 'washer',
    sections: [
      {
        id: 'quick-answer',
        heading: 'Why is my washer not spinning?',
        answer:
          'Most washers stop the spin on purpose when something is not right: water is still in the drum, the load is off balance, the lid or door has not locked, or there are too many suds. If none of those apply, a worn drive belt, a broken motor coupler, the lid switch or door lock, or the motor itself is the usual cause.',
        paragraphs: [
          'Before a washer spins, it runs through a short checklist. The drum has to be drained, the lid or door has to be locked, the load has to be balanced closely enough that the tub will not bang into the cabinet, and the control has to see the motor reach speed. If any check fails, the control slows the spin, tries again or stops and shows a code.',
          'That is why a washer that will not spin is often working exactly as designed. The useful question is which check failed. The water level, the noises it makes and any code on the display tell you, and most of the answers take a few minutes to confirm without tools.',
        ],
      },
      {
        id: 'water-in-drum',
        heading: 'First question: is there still water in the drum?',
        paragraphs: [
          'A washer will not spin a drum full of water. The pump has to empty it first, so a drain problem shows up as a spin problem. If you open the lid or door at the end of a cycle and see standing water, start with the drain, not the spin, and work through [the checks for a washer that won\'t drain](/blog/washer-not-draining/) first.',
        ],
        list: [
          'Check the drain hose behind the washer for a kink, especially if the washer was pushed back recently.',
          'Look for a sock or small item caught in the pump filter. On most front-load washers the filter sits behind a small door at the bottom front. Put towels down first; water will come out.',
          'Make sure the house drain or standpipe is not backing up. If the standpipe overflows when the washer pumps, the clog is in the house drain, not the washer.',
          'Watch for drain codes: 5C or 5E on Samsung, OE on LG, F9 E1 or Ld on Whirlpool and Maytag, E21 on Frigidaire and Electrolux.',
        ],
        after: [
          'If the drum is empty at the end of the cycle and the clothes are still soaking, the drain is fine and the problem is in the spin itself. Keep reading.',
        ],
      },
      {
        id: 'match-the-pattern',
        heading: 'Match what your washer is doing',
        paragraphs: ['The way a washer fails to spin narrows the cause quickly. Find the row closest to what you see.'],
        table: {
          caption: 'Washer spin problems: what you see, the likely cause and who fixes it',
          head: ['What you see', 'Likely cause', 'Who fixes it'],
          rows: [
            ['Water left in the drum, no spin', 'Clogged pump filter, kinked hose or failed drain pump', 'Filter and hose: you. Pump: a technician'],
            ['Starts to spin, slows, tries again, then stops', 'Unbalanced load, or the washer is not level', 'You, usually'],
            ['Spins slowly, clothes come out dripping', 'Overloaded drum, too many suds, or a slipping belt', 'Load and detergent: you. Belt: a technician'],
            ['Drum empty, motor hums, drum does not turn', 'Broken motor coupler, worn belt or seized pulley', 'A technician'],
            ['Lid lock clicks over and over, no spin', 'Lid not fully closed, or a failing lid lock or switch', 'Check the lid, then a technician'],
            ['Front-load door will not lock, no spin', 'Door latch, door lock or something caught in the door', 'Check the door, then a technician'],
            ['Grinding or roaring before it quits', 'Worn tub bearings or a damaged drive part', 'A technician'],
            ['Nothing happens at the spin step, no code', 'Control board, motor control or wiring', 'A technician'],
          ],
        },
      },
      {
        id: 'unbalanced-fix',
        heading: 'Unbalanced load: the 3-minute fix',
        paragraphs: [
          'An off-balance load is the single most common reason a washer will not finish spinning. Samsung’s UB and UE codes and LG’s UE code mean exactly this: the control sensed the drum wobbling and stopped the spin for safety. Whirlpool, Maytag, Amana and Kenmore top-loaders often show uL.',
        ],
        steps: [
          {
            title: 'Pause and wait for the drum to stop',
            text: 'Press Pause or Cancel and wait until the drum stops completely. The lid or door stays locked until it does; do not force it.',
          },
          {
            title: 'Spread the load out',
            text: 'Untangle sheets and pull apart anything wrapped around itself. On a top-loader, push clothes evenly around the drum instead of piling them on one side.',
          },
          {
            title: 'Fix the load size',
            text: 'Take a few items out of an overloaded drum. For a very small load, such as one pair of jeans or a single bathrobe, add two or three towels so the weight spreads evenly. LG suggests the same.',
          },
          {
            title: 'Run Drain and Spin',
            text: 'Select Drain and Spin or Spin Only and run it. If it spins up normally now, the load was the problem, not the washer.',
          },
        ],
        after: [
          'Wash bulky items like comforters, rugs and dog beds on their own, on the Bulky or Bedding cycle. A waterproof mattress cover or a single heavy rug will very likely throw a drum off balance.',
        ],
      },
      {
        id: 'level-and-bolts',
        heading: 'Level the washer and check for shipping bolts',
        paragraphs: [
          'An unlevel washer reads as an unbalanced load on every cycle. Put a level on the top of the washer, front to back and side to side, and press on each corner. If it rocks, adjust the front feet until all four sit firmly on the floor, then tighten the lock nuts against the cabinet so the feet cannot creep. Samsung also advises against setting a washer on a stand or trolley it was not designed for.',
          'If the washer was just installed or moved, check the back for shipping bolts. Front-load washers ship with long bolts that lock the tub in place for transport. Left in, they make the washer shake violently and refuse to spin. The owner’s manual shows where they are; they come out with a wrench and the holes take plastic caps.',
          'Moves are common across Bell County, especially between Killeen, Harker Heights and Temple, and a washer that worked fine before a move and shakes or stops spinning after it usually has a bolt still in, a foot out of level or a hose kinked behind it.',
        ],
      },
      {
        id: 'lid-and-door',
        heading: 'Lid locks, door locks and switches',
        alert: {
          title: 'Never bypass a lid switch or door lock.',
          text: 'Taping down a switch or wedging a latch lets the drum spin with the lid open, which can injure hands and arms. If the lock does not work, the fix is the part, not a workaround.',
        },
        paragraphs: [
          'Every washer refuses to spin unless it knows the lid or door is shut and locked. On top-loaders, a lid switch or lid lock does this job; on front-loaders, a door lock with a small motor or solenoid. When the lock does not engage, the washer may fill and wash normally and then stop before the spin.',
          'Check the simple things first. Make sure nothing is caught in the lid or door, such as a sleeve or a towel corner. On front-loaders, look for clothing pressed against the door seal. Close the lid or door firmly, unplug the washer for about five minutes, as Whirlpool suggests, and then try a spin cycle again.',
          'Codes that point here include dC, dE or dE1 on Samsung, dE on LG, F5 E2 on Whirlpool and Maytag front-loaders and E41 on Frigidaire and Electrolux. Repeated clicking from the lid lock with no spin is another sign. A lock or switch that still will not engage after a reset needs testing with a meter, and that means taking off panels near wiring.',
        ],
      },
      {
        id: 'brand-codes',
        heading: 'Spin-related error codes by brand',
        paragraphs: ['Codes vary by model and year, so check the owner’s manual too. These are the common ones that stop a spin.'],
        table: {
          caption: 'Washer error codes that stop the spin cycle, by brand',
          head: ['Brand', 'Unbalanced', 'Door or lid', 'Drain', 'Suds', 'Motor'],
          rows: [
            ['Samsung', 'UB, UE', 'dC, dE, dE1', '5C, 5E, nd', 'Sd, SUd', '3C, 3E'],
            ['LG', 'UE', 'dE', 'OE', 'SUD', 'LE, CE'],
            ['Whirlpool, Maytag (front-load)', 'See manual', 'F5 E2', 'F9 E1', 'See manual', 'F7 E1'],
            ['Whirlpool, Maytag, Amana, Kenmore (top-load)', 'uL', 'See manual', 'Ld', 'Sd', 'See manual'],
            ['Frigidaire, Electrolux', 'See manual', 'E41', 'E21', 'See manual', 'See manual'],
          ],
        },
        after: [
          'The free error code decoder on this site explains each of these, with safe first checks and when to stop using the washer.',
        ],
      },
      {
        id: 'suds',
        heading: 'Too many suds can stop the spin',
        paragraphs: [
          'High-efficiency washers use very little water. Regular detergent, or too much HE detergent, makes foam that the washer cannot spin through. The control senses the suds, adds rinses or slows the spin, and you get a long cycle that ends with wet clothes. Samsung shows Sd or SUd, LG shows SUD, and Whirlpool-built top-loaders show Sd.',
          'Use only HE detergent in an HE washer and measure it; most loads need far less than the cap holds. Detergent pods count as a full dose, so do not add liquid on top. If a load is already foaming, run a Rinse and Spin cycle with no detergent, and run a cleaning cycle with a washer cleaner afterward to clear the residue.',
          'Hard water in much of Central Texas makes people reach for more detergent, which makes the suds problem worse. A water softener, or a measured dose of a detergent made for hard water, works better than adding more.',
        ],
      },
      {
        id: 'top-vs-front',
        heading: 'Top-load and front-load washers fail differently',
        list: [
          'Top-loaders with an agitator: the classic no-spin cause is a broken motor coupler, a small rubber and plastic part that links the motor to the transmission. It is designed to break if the drum is overloaded, which protects the more expensive parts. A worn drive belt or a lid switch is next.',
          'High-efficiency top-loaders without an agitator: these lock the lid during the spin. Lid lock faults, unbalanced loads and suds are the common causes. Many sense the load weight and will refuse to spin a single heavy item.',
          'Front-loaders: door locks, drain pump filters full of socks and coins, and worn tub bearings are the usual suspects. A roaring or grinding sound that gets louder over weeks before the spin stops points to bearings.',
        ],
      },
      {
        id: 'myths',
        heading: 'Washer spin myths',
        compare: [
          {
            myth: 'Adding more clothes will help the washer balance.',
            fact: 'Overloading is a leading cause of spin problems. Fill the drum loosely, and only add towels when the load is very small.',
          },
          {
            myth: 'A washer that shakes is about to break.',
            fact: 'Most shaking comes from an unbalanced load, an unlevel washer or shipping bolts left in. All three are free to fix.',
          },
          {
            myth: 'More detergent means cleaner clothes.',
            fact: 'In an HE washer, extra detergent makes suds that stop the spin and leave residue in the clothes.',
          },
          {
            myth: 'If it does not spin, the motor is dead.',
            fact: 'Motors are rarely the first suspect. Drain clogs, the load, the lid lock, a coupler or a belt are far more common.',
          },
        ],
      },
      {
        id: 'repair-or-replace',
        heading: 'Is a washer that will not spin worth repairing?',
        paragraphs: [
          'Most washers last about 10 to 13 years. The part that failed usually decides the answer more than the age does.',
        ],
        list: [
          'Usually worth fixing: a lid switch or lid lock, a door lock, a drive belt, a motor coupler, a drain pump or a clogged filter. These are common, relatively inexpensive parts.',
          'Worth pricing carefully: a control board or a motor on a washer more than 8 years old.',
          'Often a reason to replace: worn tub bearings on a front-load washer, because the repair takes the whole tub apart and the labor adds up.',
        ],
        after: [
          'The repair cost estimator on this site compares the likely repair against a new washer based on its age and type. Ask the technician to confirm which part failed and the price before any work starts.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When to call a technician',
        paragraphs: [
          'Call when the drum is empty and the load is balanced but it still will not spin; when the motor hums and the drum does not turn; when the lid or door lock will not engage after a reset; when you hear grinding or roaring; or when a drain or motor code keeps coming back after the filter and hose are clear. Belts, couplers, locks, pumps and motor controls all sit behind panels near water and wiring.',
          'In Temple, Belton, Killeen and the rest of Bell County, a washer that stops mid-week often means a pile of wet laundry and a trip to the laundromat, so it is worth a call as soon as the simple checks are done.',
        ],
        after: [
          'Before you call, note the brand, whether it is top-load or front-load, the model number (usually under the lid, on the door frame or on the back), any code on the display and which row of the table above matches what the washer is doing.',
        ],
      },
    ],
    safety:
      'Unplug the washer before checking the pump filter, hoses or leveling feet, and put towels down before opening a drain filter. Never bypass a lid switch or door lock, and never reach into a drum that is still moving.',
    faqs: [
      {
        q: 'Why does my washer fill and wash but not spin?',
        a: 'Usually the drum has not drained, the load is unbalanced, or the lid or door lock has not engaged. On older top-loaders, a broken motor coupler or a worn belt is also common.',
      },
      {
        q: 'How do I reset a washer that will not spin?',
        a: 'Cancel the cycle, wait for the drum to stop, and unplug the washer for about five minutes. Then plug it back in and run Drain and Spin. If a code returns, look it up before running more cycles.',
      },
      {
        q: 'What does UE or UB mean on my washer?',
        a: 'On Samsung and LG washers, UE or UB means an unbalanced load. Spread the clothes out, remove some items or add towels to a small load, check that the washer is level, then run Spin again.',
      },
      {
        q: 'Why are my clothes still soaking wet after the cycle?',
        a: 'Water left in the drum points to a drain problem. If the drum is empty but clothes are dripping, the spin was slowed by an unbalanced load, too many suds, an overloaded drum or a slipping belt.',
      },
      {
        q: 'Can a washer be too full to spin?',
        a: 'Yes. An overloaded drum cannot balance, and many washers will not spin at full speed when they sense too much weight. Fill the drum loosely and wash bulky items on their own.',
      },
      {
        q: 'How long should a washer spin cycle take?',
        a: 'Usually 8 to 15 minutes, depending on the cycle and spin speed. A spin that keeps restarting or runs much longer usually means the washer is trying to balance the load or clear suds.',
      },
    ],
    sources: [
      { name: 'Whirlpool: Not spinning, washer', url: 'https://producthelp.whirlpool.com/Laundry/Washers/Top_Load_Washer/Cycle_Concerns/Not_Spinning_-_Washer' },
      { name: 'Whirlpool: Washer not draining or spinning? Troubleshooting guide', url: 'https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide' },
      { name: 'Whirlpool: Lid locking on a top load high efficiency washer', url: 'https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Lid_Locking_on_a_Top_Load_High_Efficiency_Washer' },
      { name: 'Samsung: How to fix a UE or UB error on a washing machine', url: 'https://www.samsung.com/in/support/home-appliances/how-to-fix-ue-ub-error-in-samsung-washing-machine' },
      { name: 'Samsung: Washing machine showing a UE code during a spin cycle', url: 'https://www.samsung.com/ie/support/home-appliances/my-samsung-washing-machine-is-showing-a-ue-code-during-a-spin-cycle-what-can-i-do/' },
      { name: 'Sears PartsDirect: LG front-load washer UE error code', url: 'https://www.searspartsdirect.com/diy/article/lg-front-load-washer-ue-error-code' },
    ],
  },
  {
    slug: 'microwave-not-heating',
    image: '/images/blog/microwave-not-heating.webp',
    title: 'Microwave Running but Not Heating? The 1-Minute Water Test and What It Tells You',
    metaTitle: 'Microwave Not Heating? The 1-Minute Water Test | Temple TX',
    metaDescription: `Microwave runs, light on, turntable spinning, food still cold? Do the 1-minute water test, rule out 5 simple causes, then see which part failed. ${phoneDisplay}.`,
    excerpt:
      'A microwave that runs but stays cold has either a setting problem you can fix in a minute or a failed high-voltage part that needs a technician. One cup of water tells you which, and this guide explains what to do after.',
    published: '2026-11-17',
    updated: '2026-11-17',
    service: 'microwave',
    sections: [
      {
        id: 'quick-answer',
        heading: 'Why is my microwave running but not heating?',
        answer:
          'If the light, fan and turntable work but food stays cold, the part that makes heat is not getting power or has failed. Rule out demo mode, a low power setting and a generator first. If those are fine, a door switch, a thermal fuse, the high-voltage diode or the magnetron is the usual cause.',
        paragraphs: [
          'The light, fan and turntable run on ordinary household power. The heat comes from the magnetron, which runs on a separate high-voltage circuit. That is why a microwave can look completely normal and still not warm anything. The question is whether something is switching that circuit off or a part in it has failed.',
        ],
      },
      {
        id: 'water-test',
        heading: 'The 1-minute water test',
        paragraphs: ['Whirlpool’s troubleshooting uses this test, and it works on any brand. It takes two minutes and gives you a clear yes or no.'],
        steps: [
          {
            title: 'Fill a microwave-safe cup',
            text: 'Pour about 1 cup (250 mL) of tap water into a glass or ceramic cup with no metal trim. Feel the water so you know how cold it starts.',
          },
          {
            title: 'Heat it on full power for 1 minute',
            text: 'Set the cup on the turntable, choose High or 100% power and run it for one minute. Make sure no lower power level is left from the last use.',
          },
          {
            title: 'Check the result',
            text: 'Warm water means the microwave is heating, and the problem is the setting, the food or the container. Water exactly as cold as it started means the microwave is not producing heat.',
          },
        ],
        after: [
          'Warm but weaker than it used to be? That often points to a magnetron that is wearing out, especially on a microwave more than 8 years old.',
        ],
      },
      {
        id: 'simple-causes',
        heading: 'Five simple causes to rule out first',
        list: [
          'Demo mode. Many microwaves have a showroom mode that runs the timer, light and turntable without heating. Check the display for "DEMO" or "D" and look up how to turn it off in the owner’s manual.',
          'Power level. A microwave left at 10% or 30% power warms very slowly. Press Power or Power Level and set it back to High.',
          'Control lock. A padlock icon, "LOC" or "L" on the display means the child lock is on. Most models unlock by holding Cancel or Start for a few seconds.',
          'Generator or inverter power. Whirlpool notes that a generator or inverter may run the lights and controls but not the heating circuit. After a storm, test it again on normal power.',
          'A quick power reset. Switch the breaker off for a minute, then back on. It clears a confused control without affecting anything else.',
        ],
      },
      {
        id: 'symptom-table',
        heading: 'Still cold? What the symptoms point to',
        table: {
          caption: 'Microwave symptoms and the part that usually causes them',
          head: ['What you notice', 'Likely cause', 'Worth repairing?'],
          rows: [
            ['Runs normally, water stays cold, sounds normal', 'Failed high-voltage diode, magnetron or capacitor', 'Often on built-in and over-the-range models'],
            ['Runs, no heat, loud hum or buzz', 'Shorted diode or a failing magnetron', 'Depends on age and type'],
            ['Heats weakly, takes twice as long', 'Magnetron wearing out', 'Compare with the price of a new unit'],
            ['Nothing happens when you press Start', 'Door switch or door latch not closing fully', 'Usually yes, a small part'],
            ['Display works, no light or fan', 'Thermal fuse or a blown internal fuse', 'Usually yes'],
            ['Stops partway through heating', 'Overheating from a blocked vent, or a thermal cutoff', 'Clear the vents first'],
            ['Sparks or arcing inside', 'Metal in the cavity, burned food, or a damaged waveguide cover', 'Stop using it until checked'],
          ],
        },
        paragraphs: [
          'On over-the-range microwaves, check the vent grille at the top too. A clogged grease filter and blocked vents make the unit run hot and shut off, which can look like a heating problem.',
        ],
      },
      {
        id: 'do-not-open',
        heading: 'Why the cover stays on',
        alert: {
          title: 'High voltage inside.',
          text: 'Parts inside a microwave can hold a dangerous electric charge even after it is unplugged. Do not remove the outer cover or reach inside the cabinet.',
        },
        paragraphs: [
          'Everything in the table above, from door switches to the magnetron, sits behind the cover next to the high-voltage capacitor. Testing those parts safely takes the right tools and a known discharge procedure, so this is one appliance where every repair past the settings belongs to a technician.',
          'Look at the door as well. The FDA advises against using a microwave whose door does not close firmly or is bent, warped or damaged, and to stop using one at once if it keeps running with the door open.',
        ],
      },
      {
        id: 'repair-or-replace',
        heading: 'Repair or replace a microwave?',
        paragraphs: [
          'Most microwaves last about 8 to 10 years. The type of microwave usually decides the answer:',
        ],
        list: [
          'Small countertop microwave: a magnetron or control board repair can cost close to a new unit. If it is more than a few years old, replacement usually makes more sense. A door switch or fuse is still worth fixing, and the age-and-cost math in [deciding whether to repair or replace an appliance](/blog/repair-or-replace-appliance/) applies here too.',
          'Over-the-range microwave: it also works as the range hood fan and light, and replacing it means removing it from the wall and cabinet. Repair is often the better value.',
          'Built-in or drawer microwave: built into the cabinets and usually higher-end, so repair is almost always worth pricing first.',
        ],
        after: [
          'Ask the technician to confirm which part failed before you decide, and to tell you the price of the repair before any work starts.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When to call a technician',
        paragraphs: [
          'Call when the water test comes back cold with demo mode, power level, control lock and power source ruled out; when it heats only weakly; when it buzzes loudly or sparks; or when the door does not latch properly. In Temple and across Bell County, over-the-range and built-in models make up most microwave repair calls, because those are the ones worth fixing.',
        ],
        after: [
          'Before you call, note the brand, the model number (usually on a label inside the door frame or on the back), whether it is countertop, over-the-range or built-in, and what the water test showed.',
        ],
      },
    ],
    safety:
      'Never run a microwave empty, and never remove its outer cover: parts inside can hold a dangerous charge after it is unplugged. Stop using it if it sparks, smells burnt, or runs with the door open.',
    faqs: [
      {
        q: 'Why is my microwave running but not heating?',
        a: 'Check for demo mode, a low power level, the control lock or generator power first. If the water test still comes back cold, a door switch, thermal fuse, high-voltage diode or the magnetron has usually failed.',
      },
      {
        q: 'How do I test if my microwave is heating?',
        a: 'Heat about 1 cup of water on full power for one minute. Warm water means it is heating. Water as cold as it started means it is not producing heat.',
      },
      {
        q: 'Can I fix a microwave that is not heating myself?',
        a: 'You can fix setting problems such as demo mode, power level and the control lock. Anything inside the cabinet should be left to a technician, because parts can hold a dangerous charge after unplugging.',
      },
      {
        q: 'Is it worth fixing a microwave that will not heat?',
        a: 'Usually yes for over-the-range and built-in models. For a small countertop microwave more than a few years old, a magnetron repair often costs close to a new one.',
      },
      {
        q: 'Why did my microwave stop heating after a storm?',
        a: 'If it runs on a generator or inverter, the lights and controls may work while the heating circuit does not. Test it again on normal power, and reset the breaker if needed.',
      },
    ],
    sources: [
      { name: 'Whirlpool: Microwave is not heating, countertop microwave', url: 'https://producthelp.whirlpool.com/Cooking/Microwaves/Countertop_Microwave/Operation/Not_Heating/Microwave_is_Not_Heating_-_Countertop_Microwave' },
      { name: 'Whirlpool: Not heating, has power, over-the-range microwave', url: 'https://producthelp.whirlpool.com/Cooking/Microwaves/Over-the-Range_Microwave/Operation/Not_Heating_or_Operating/Not_Heating_-_Has_Power_-_Over-the-Range_Microwave' },
      { name: 'Whirlpool: Not heating, built-in microwave', url: 'https://producthelp.whirlpool.com/Cooking/Microwaves/Built-In_Microwave/Operation/Not_Heating/Not_Heating_-_Built-In_Microwave' },
      { name: 'FDA: Microwave oven radiation (archived)', url: 'https://public4.pagefreezer.com:443/content/FDA/02-11-2021T10:11/https://www.fda.gov/node/361839' },
      { name: 'Health Physics Society: Microwave ovens', url: 'https://hps.org/hpspublications/articles/microwaveovens.html' },
    ],
  },
  {
    slug: 'stove-burner-not-working',
    image: '/images/blog/stove-burner-not-working.webp',
    title: 'Stove Burner Not Working? A Diagnosis Chart for Gas and Electric Stoves',
    metaTitle: 'Stove Burner Not Working? Gas & Electric Fixes | Temple TX',
    metaDescription: `Gas burner clicking but not lighting, a weak yellow flame, or an electric coil that stays cold? Find the cause in one chart, then the safe fix. ${phoneDisplay}.`,
    excerpt:
      'Start with the chart: find your stove type and what the burner is doing, and it points to the likely cause and whether the fix is yours or a technician’s. Step-by-step checks for gas and electric burners follow.',
    published: '2026-11-09',
    updated: '2026-11-09',
    service: 'oven',
    sections: [
      {
        id: 'diagnosis-chart',
        heading: 'Why is my stove burner not working?',
        answer:
          'On a gas stove, a burner that clicks but will not light is usually a burner cap that is out of place, a wet or dirty igniter, or clogged burner ports. On an electric stove, a cold burner is usually a burned-out element or a loose connection, which a simple swap test can tell apart.',
        paragraphs: ['Find the row that matches what you see. The last column tells you whether the fix is a homeowner check or a technician job.'],
        table: {
          caption: 'Stove burner symptoms, likely causes and who fixes them',
          head: ['What you see', 'Stove type', 'Most likely cause', 'Who fixes it'],
          rows: [
            ['Clicks, no flame', 'Gas', 'Burner cap out of place, water under the cap, or a dirty igniter', 'You, usually'],
            ['Keeps clicking after it lights', 'Gas', 'Moisture after cleaning, or a knob not turned fully', 'You, usually'],
            ['No click on any burner', 'Gas', 'No power to the range, cooktop lock on, or a failed spark module', 'Check power first, then a technician'],
            ['Yellow, orange or uneven flame', 'Gas', 'Clogged burner ports or a misaligned cap; on propane, wrong orifices', 'Ports: you. Orifices: a technician'],
            ['Weak or lifting flame', 'Gas', 'Low gas pressure, or a range never converted for propane', 'A technician'],
            ['One coil stays cold', 'Electric coil', 'Burned-out element or a worn receptacle', 'Element: you. Receptacle: a technician'],
            ['Coil stuck on high', 'Electric coil', 'Failed burner switch', 'A technician'],
            ['Glass-top zone will not heat', 'Electric smooth top', 'Failed radiant element, limiter or switch', 'A technician'],
            ['Cracked glass top', 'Electric smooth top', 'Damaged glass', 'Stop using it; a technician'],
          ],
        },
      },
      {
        id: 'gas-clicking',
        heading: 'Gas burner clicking but not lighting: 5 checks in order',
        alert: {
          title: 'Smell gas?',
          text: 'Stop here. Do not light anything or flip switches. Leave the house and call 911 or your gas company from outside. Once they have made it safe, ask about [same-day appliance repair in Temple](/appliance-repair-temple-tx/) for the range itself.',
        },
        paragraphs: ['Turn every knob off and let the burner cool before each check.'],
        steps: [
          {
            title: 'Reseat the burner cap',
            text: 'Lift the cap off and set it back so it sits flat and level on the burner base. Whirlpool notes the cap has to sit on the base for the burner to light. On many models, small pins on the base line up with notches in the cap.',
          },
          {
            title: 'Dry it out',
            text: 'A boil-over or a fresh cleaning can leave water under the cap or on the igniter. Remove the cap, pat the parts dry and let them air-dry for a few hours before trying again.',
          },
          {
            title: 'Clean the igniter tip',
            text: 'Food and grease on the small ceramic igniter weaken the spark. Wipe it gently with a dry toothbrush. Do not wet it or bend it.',
          },
          {
            title: 'Clear the burner ports',
            text: 'With the burner off and cool, open clogged ports with a straight pin or small-gauge wire, as Amana and Haier advise. Do not use a toothpick; it can break off inside a port.',
          },
          {
            title: 'Check the cooktop lock and the gas line',
            text: 'Many ranges have a cooktop lock: with it on, the igniter clicks but the burner will not light. If the gas was just turned back on after service, light one burner first so the air clears from the line.',
          },
        ],
        after: [
          'If one burner sparks well and lights while another sparks weakly or not at all, the problem is that burner’s igniter or wire. If none of the burners click, check that the range is plugged in and the breaker is on before anything else.',
        ],
      },
      {
        id: 'gas-flame',
        heading: 'What a yellow or weak gas flame means',
        paragraphs: [
          'A healthy burner flame is mostly blue with even little cones all the way around the burner. Yellow or orange tips, a ragged ring or a flame that lifts off the burner tell you the gas is not burning cleanly.',
          'Clean ports and a properly seated cap fix most uneven flames. A flame that stays yellow after cleaning should not be ignored: incomplete burning wastes gas and can produce carbon monoxide.',
          'Many homes outside Temple, in Salado, Troy and rural Bell County, run on propane. A range set up for natural gas burns propane with tall yellow flames, and a range set up for propane runs natural gas with small, weak flames. If the flame changed after a move or a new range was installed, ask whether it was converted. Conversion means changing orifices and settings, which is a job for a technician.',
        ],
      },
      {
        id: 'electric-coil',
        heading: 'Electric coil burner not heating: the swap test',
        paragraphs: ['This test tells you in two minutes whether the coil itself failed or the problem is behind it.'],
        steps: [
          {
            title: 'Turn everything off and let it cool',
            text: 'Make sure every knob is off and the coils are cool to the touch.',
          },
          {
            title: 'Swap the coils',
            text: 'Unplug the cold coil from its socket and a working coil of the same size from another position, then trade places. Push each one straight in until it seats firmly.',
          },
          {
            title: 'Read the result',
            text: 'If the cold coil stays cold in the new spot, the coil is burned out, and a matching replacement fixes it. If the working coil goes cold in the old spot, the socket (receptacle) or the switch is the problem.',
          },
        ],
        after: [
          'Look closely at the coil too. Blisters, a bulge or a break in the metal mean it is done. Newer coil elements have a small sensor in the center; Frigidaire advises checking that it springs back up when pressed, because a stuck sensor keeps the coil from heating fully. A burned, black socket or a coil stuck on high both point to parts that sit next to live wiring, so leave those to a technician.',
        ],
      },
      {
        id: 'glass-top',
        heading: 'Smooth glass cooktop zone not heating',
        paragraphs: [
          'Radiant elements sit under the glass, so there is no swap test. First confirm the cooktop lock is off and try the zone with a pan that sits flat. If the hot surface light comes on but the zone stays cold, or a zone glows but barely heats, the element, its temperature limiter or the control switch has likely failed.',
          'If the glass is cracked, stop using that cooktop. Spills can reach the wiring through a crack, and the glass can break further when heated.',
        ],
      },
      {
        id: 'myths',
        heading: 'Stove burner myths to skip',
        compare: [
          {
            myth: 'Spraying cleaner on the igniter clears it faster.',
            fact: 'Liquid on the igniter is a common reason it stops sparking. Clean it dry and let it air-dry after any spill.',
          },
          {
            myth: 'A toothpick is the safe way to clear burner ports.',
            fact: 'Wood can snap off inside a port. A straight pin or small-gauge wire is the usual advice.',
          },
          {
            myth: 'A yellow flame is normal on an older stove.',
            fact: 'Age is not the cause. Dirty ports, a misaligned cap or the wrong orifices are, and a flame that stays yellow should be checked.',
          },
          {
            myth: 'A dead coil means a new stove.',
            fact: 'A coil element is one of the simplest parts to replace. Do the swap test before you shop for a range.',
          },
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When a stove burner needs a technician',
        paragraphs: [
          'Call when the cap is seated, the burner is dry and clean and it still will not light; when no burner clicks even with power on; when a gas flame stays yellow or lifts after cleaning; or when an electric position stays cold with a known-good coil. Spark modules, igniter wires, gas valves, receptacles and switches all sit inside the range near gas or live wiring.',
          'Many stove repairs come down to one inexpensive part, and gas and electric ranges often last 13 years or more, so a burner problem alone is rarely a reason to replace the whole range.',
        ],
        after: [
          'Before you call, note whether the stove is gas, propane or electric, the brand and model number (usually on a tag inside the oven door frame or behind the storage drawer), which burner is affected and what you see from the chart above.',
        ],
      },
    ],
    safety:
      'Turn every knob off and let the cooktop cool before any check. Unplug the range or switch off its breaker before touching a coil socket. If you smell gas, leave the house and call 911 or your gas company from outside.',
    faqs: [
      {
        q: 'Why is my gas stove clicking but not lighting?',
        a: 'Most often the burner cap is out of place, water got under the cap or onto the igniter, or the burner ports are clogged. Reseat the cap, dry the parts and clear the ports before calling.',
      },
      {
        q: 'Why does my stove keep clicking after the burner lights?',
        a: 'Usually moisture from cooking or cleaning, or a knob that is not turned fully past the light setting. Let the burner dry for a few hours. Constant clicking with everything dry points to a switch.',
      },
      {
        q: 'How do I know if a coil burner is bad?',
        a: 'Swap it with a working coil of the same size. If the problem moves with the coil, the coil failed. If it stays in the same spot, the socket or switch is at fault.',
      },
      {
        q: 'Is a yellow flame on a gas stove dangerous?',
        a: 'It means the gas is not burning cleanly. Clean the ports and reseat the cap. If it stays yellow, have it checked, because incomplete burning can produce carbon monoxide.',
      },
      {
        q: 'Can I still use the other burners if one is not working?',
        a: 'Usually yes, as long as there is no gas smell, no sparking and no cracked glass. If there is, stop using the stove until it is checked.',
      },
    ],
    sources: [
      { name: 'Whirlpool: Gas burners are clicking but not lighting', url: 'https://producthelp.whirlpool.com/Cooking/Cooktops/Product_Info/Cooktop_Product_Assistance/Gas_Burners_are_Clicking_but_Not_Lighting' },
      { name: 'Whirlpool: Clicking or ticking, gas and dual fuel range', url: 'https://producthelp.whirlpool.com/Cooking/Wall_Ovens_and_Ranges/Gas_and_Dual_Fuel_Range/Noise/Gas_Cooktop/Clicking_or_Ticking_-_Gas_and_Dual_Fuel_Range' },
      { name: 'KitchenAid: Clicking or ticking, gas range', url: 'https://producthelp.kitchenaid.com/Cooking/Wall_Ovens_and_Ranges/Ranges/Noise/Cooktop/Gas_Cooktop/Clicking_or_Ticking_-_Gas_Range' },
      { name: 'Amana: Surface burner flames too high, too low, uneven or yellow', url: 'https://producthelp.amana.com/Cooking/Wall_Ovens_and_Ranges/Gas_and_Dual_Fuel_Range/Burner_Concerns/Flames_Concerns/Surface_burner_flames_too_high%2C_too_low%2C_uneven%2C_yellow_and%2F%2For_noisy_-_Gas_and_Dual_Fuel_Range' },
      { name: 'Haier Appliances: Yellow or uneven gas burner flame', url: 'https://www.haierappliances.com/support/support-content/34835' },
      { name: 'Frigidaire: Ranges, no heating', url: 'https://owner.frigidaire.com/support-articles/article/1819544-ranges-no-heating' },
      { name: 'Atmos Energy: Recognizing a natural gas leak', url: 'https://atmosenergy.com/safety/recognizing-leak' },
    ],
  },
  {
    slug: 'ice-maker-not-working',
    image: '/images/blog/ice-maker-not-working.webp',
    title: 'Refrigerator Ice Maker Not Working? 9 Fixes to Try First',
    metaTitle: 'Ice Maker Not Working? 9 Fixes to Try First | Temple TX',
    metaDescription: `Ice maker not making ice, making small cubes or leaking? 9 safe checks in the right order, what each symptom means and when to call. ${phoneDisplay}.`,
    excerpt:
      'Most ice makers that stop working have a simple cause: the shutoff arm is up, the freezer is too warm, the filter is clogged or the fill tube has frozen. Here is the order to check them, what each symptom points to and when the fix needs a technician.',
    published: '2026-11-01',
    updated: '2026-11-01',
    service: 'refrigerator',
    sections: [
      {
        id: 'short-version',
        heading: 'Why is my ice maker not making ice? The quick answer',
        paragraphs: [
          'An ice maker needs three things to work: power and the "on" setting, a freezer cold enough to freeze the water, and a steady supply of water. When one of those is missing, ice stops. Check them in this order, because the first checks are free and take seconds:',
        ],
        list: [
          'Make sure the ice maker is switched on and the shutoff arm or bail wire is down.',
          'Check the freezer temperature. It should read about 0°F.',
          'Look for a full or jammed ice bin, or cubes frozen together into one block.',
          'Replace the water filter if it is more than six months old.',
          'Check that the water supply valve behind the refrigerator is fully open and the line is not kinked.',
          'Look for ice blocking the fill tube at the back of the ice maker.',
        ],
        after: [
          'If the ice maker is new or was just reconnected, give it up to 24 hours before deciding anything is wrong. GE notes a new icemaker can take that long to get cold enough to make its first batch.',
        ],
      },
      {
        id: 'nine-fixes',
        heading: '9 fixes to try before you call',
        paragraphs: ['Unplug the refrigerator or switch it off before you touch anything behind the bin or near the ice maker head.'],
        list: [
          'Turn it on. Many models have an Ice Off button or a switch on the ice maker itself, and it is easy to bump while cleaning. On older styles, a wire arm (bail) that is raised tells the ice maker the bin is full, so it stops.',
          'Lower the freezer temperature. GE recommends 0°F for the freezer, and its icemaker has to reach about 15°F before a cycle begins. Samsung says the freezer must be 0°F or colder to make ice. A freezer at 10°F can still keep food frozen while the ice maker sits idle.',
          'Empty and reseat the bin. Remove the bin, break up any clump of cubes and put it back until it clicks into place. A bin that is not seated can stop the ice maker on many door-mounted designs.',
          'Replace the water filter. Whirlpool recommends a new filter about every six months, sooner with heavy use or poor water. A clogged filter cuts the flow to the ice maker before it slows the water dispenser much.',
          'Open the supply valve and check the line. The small valve behind the refrigerator or under the sink should be fully open. Look for a kink in the line where the refrigerator was pushed back.',
          'Thaw a frozen fill tube. Ice in the tube that feeds the mold blocks all water. With the power off, warm the tube gently with a hair dryer on low, keeping it away from wiring and plastic. Do not use a knife or a heat gun.',
          'Run the test cycle. Samsung ice makers have a Test button: hold it until you hear a chime, which can take up to 10 seconds, and listen for the ice maker to move. Other brands have their own test or reset steps in the owner’s manual.',
          'Check the water pressure. Samsung lists 20 to 125 psi for its ice makers. If the water dispenser is slow and the cubes come out small or hollow, low pressure or a clogged filter is the usual cause.',
          'Reset it with the power. Unplug the refrigerator for a couple of minutes and plug it back in. If the control simply locked up, ice should start again within a few hours.',
        ],
        after: [
          'After any change, give it a full day. The freezer has to come back down to temperature, and each batch takes time to freeze. Throw out the first few batches after a filter change or a new install so the line clears.',
        ],
      },
      {
        id: 'what-symptoms-mean',
        heading: 'What each ice maker symptom usually means',
        paragraphs: [
          'No ice at all, and the water dispenser works. The water reaches the door but not the ice maker, so look at the ice maker itself: it is switched off, the freezer is too warm, the fill tube is frozen, or the ice maker’s own water valve or motor has failed.',
          'No ice and no water from the dispenser. The problem is upstream: the house supply valve, a kinked line, a clogged filter or a failed water inlet valve on the back of the refrigerator.',
          'Small, hollow or misshapen cubes. Not enough water reaches the mold. A clogged filter or low pressure is the usual cause, and a partly frozen fill tube can do the same.',
          'Ice frozen into a solid block. The bin sat too long without being used, the freezer warmed up and refroze (often after a power outage), or water is dripping into the bin from a leaking valve.',
          'Ice maker makes ice but will not drop it. The cubes freeze but stay in the mold. On many designs, a small heater or a motor releases the cubes, and a failure there needs a part.',
          'Water leaking or ice forming under the ice maker. A cracked fill tube, an overfilling valve or a refrigerator that is not level can send water where it should not go.',
          'An error code on the display. Samsung’s 39E and 39C and LG’s Er IF point at the ice maker or its fan. The error code decoder on this site explains the common ones.',
        ],
      },
      {
        id: 'temple-water',
        heading: 'Hard water, hot garages and outages in Central Texas',
        paragraphs: [
          'Central Texas water often carries minerals, and those minerals build up in filters, inlet valves and the screen where the water line enters the refrigerator. In Temple, Belton and Killeen homes that skip filter changes, a slow ice maker is often the first sign. Changing the filter on schedule protects the valve as well as the taste of the ice.',
          'Refrigerators in a garage have a harder time. On the hottest summer days the freezer may not get cold enough to make ice, and on a cold winter night the water line can freeze. If the ice maker only stops in July or after a freeze, tell the technician; it narrows the search.',
          'After a power outage, check the bin. Cubes that melted and refroze into a block should be thrown out, and the ice maker may need a reset before it starts again.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When an ice maker needs a technician',
        paragraphs: [
          'Call when the freezer is at 0°F, the filter is new, the water is on and the ice maker still does nothing after 24 hours. At that point the usual suspects are the water inlet valve, the ice maker module or motor, the fan that cools the ice compartment on door-mounted designs, or a wiring fault in the door hinge. Each one needs testing with a meter, and the inlet valve sits on the back of the refrigerator near live connections.',
          'Call sooner if water is leaking onto the floor, if the freezer itself is warming up, or if you see frost building inside the ice compartment. Those point to a valve, a defrost or a seal problem that will get worse.',
        ],
        after: [
          'Before you call, write down the brand and model number from the label inside the fresh-food section, whether the water dispenser still works, and any code on the display. Ask the technician whether the fix is a single part or a whole ice maker assembly, and what it will cost before work starts.',
        ],
      },
    ],
    safety:
      'Unplug the refrigerator before working near the ice maker or the bin. Keep heat away from wiring and plastic, never chip ice out with a knife or screwdriver, and turn off the water supply before disconnecting any line.',
    faqs: [
      {
        q: 'How long does it take an ice maker to make ice?',
        a: 'A new or reset ice maker can take up to 24 hours to make its first batch. After that, most make a tray of cubes every few hours, slower when the door is opened often.',
      },
      {
        q: 'Why is my ice maker not making ice but the water works?',
        a: 'Water reaches the dispenser but not the ice maker, so the cause is at the ice maker: it is switched off, the freezer is too warm, the fill tube is frozen, or its own valve or motor has failed.',
      },
      {
        q: 'Can a clogged water filter stop an ice maker?',
        a: 'Yes. A clogged filter cuts the flow, which leads to small, hollow cubes or no ice at all. Replace it about every six months, sooner if your water is hard.',
      },
      {
        q: 'How do I reset my refrigerator ice maker?',
        a: 'It depends on the brand. Many reset by unplugging the refrigerator for a few minutes. Samsung models use a Test button held until a chime. Check the owner’s manual for your model.',
      },
      {
        q: 'Is it worth repairing an ice maker?',
        a: 'Usually, yes. A valve, a fill tube heater or a replacement ice maker assembly costs far less than a new refrigerator. If the refrigerator is old and also cooling poorly, compare repair against replacement.',
      },
    ],
    sources: [
      { name: 'GE Appliances: Icemaker not producing ice', url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=39364' },
      { name: 'GE Appliances: New icemaker not producing ice', url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=39365' },
      { name: 'Whirlpool: Ice maker not working troubleshooting', url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Product_Assistance/Ice_Maker_Not_Working_-_Troubleshooting' },
      { name: 'Whirlpool: Water dispensing slowly', url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Ice_and_Water_Concerns/Water_and_Dispenser_Concerns/Water_Dispensing_Slowly' },
      { name: 'Samsung US: Ice maker not making ice (test button)', url: 'https://www.samsung.com/us/support/troubleshoot/TSG10002387/' },
      { name: 'Samsung: Water pressure required for the water line', url: 'https://www.samsung.com/hk_en/support/home-appliances/what-is-the-water-pressure-required-for-installing-water-line' },
    ],
  },
  {
    slug: 'refrigerator-not-cooling',
    image: '/images/blog/refrigerator-not-cooling.webp',
    title: 'Refrigerator Not Cooling? What to Check First and When to Call',
    metaTitle: 'Refrigerator Not Cooling? 7 Checks to Try First | Temple TX',
    metaDescription: `Fridge warm but freezer cold, or both sections warm? Protect the food, try 7 safe checks and see which parts usually fail. Stuck? Call ${phoneDisplay}.`,
    excerpt:
      'A warm refrigerator is usually a fan, a defrost problem or dusty coils, not a dead compressor. Here is how to protect your food, what to check first and what the symptoms tell you.',
    published: '2026-10-14',
    updated: '2026-10-15',
    service: 'refrigerator',
    sections: [
      {
        id: 'short-version',
        heading: 'Warm fridge: the quick answer',
        list: [
          'Keep the doors closed. A closed refrigerator keeps food safe for about 4 hours without cooling.',
          'Check the temperature setting, the power and whether the doors are sealing.',
          'Clean the condenser coils and make sure nothing blocks the vents inside.',
          'Notice the pattern: freezer cold and fridge warm, both warm, or clicking. Each points to different parts.',
          'If it is still warm after these checks, call a technician. Most causes are common, repairable parts.',
        ],
      },
      {
        id: 'protect-food',
        heading: 'First, protect the food',
        paragraphs: [
          'Keep the doors shut as much as you can. According to USDA food safety guidance, a refrigerator that stays closed keeps food safe for about 4 hours. A full freezer holds its temperature for about 48 hours, or about 24 hours if it is half full.',
          'Put an appliance thermometer on a middle shelf. The fresh-food section should be at or below 40°F and the freezer at or near 0°F. Perishable foods like meat, poultry, seafood, milk, eggs and leftovers that have been above 40°F for more than 2 hours should be thrown out. When in doubt, throw it out, and never taste food to decide whether it is safe.',
          'If you have a cooler, move the most perishable items into it with ice. Frozen food that still has ice crystals or is at 40°F or below can be refrozen or cooked.',
        ],
      },
      {
        id: 'safe-checks',
        heading: 'Safe checks to try first',
        paragraphs: [
          'Many warm refrigerators turn out to have a simple cause. These checks take about fifteen minutes and need no tools beyond a vacuum.',
        ],
        list: [
          'Check the setting. Dials and touch controls get bumped during cleaning or by kids. Some models also have a showroom or demo mode that turns cooling off while the lights stay on.',
          'Confirm power. If the light is off too, check the outlet and the breaker. A GFCI outlet in a garage or kitchen may have tripped.',
          'Close the doors properly. A tall bottle, a drawer out of its track or a full door bin can hold a door open just enough to let warm air in.',
          'Test the door seal. Close the door on a dollar bill. If it slides out with no resistance at several points, the gasket may not be sealing.',
          'Clear the vents. Inside the fridge and freezer there are small vents that move cold air between the sections. Packed food in front of them stops the airflow.',
          'Clean the condenser coils. Unplug the refrigerator, then vacuum the coils behind the bottom grille or on the back. Dusty coils make the system work harder and cool less.',
          'Give it room. A refrigerator pushed tight into a cabinet or against a wall needs space to release heat. Check the clearance in your owner’s manual.',
        ],
        after: [
          'If you changed a setting or cleaned the coils, give the refrigerator up to 24 hours to settle before deciding it still has a problem.',
        ],
      },
      {
        id: 'what-it-means',
        heading: 'What the symptoms point to',
        paragraphs: [
          'Freezer cold, fridge warm. This is the most common pattern. Cold air for the fresh-food section usually comes from the freezer, so if it stops flowing, the fridge warms first. Common causes are a failed evaporator fan, a damper that is stuck closed, or a defrost problem that has let frost build up on the evaporator coil. Heavy frost on the back wall of the freezer is a strong clue that the defrost system has failed.',
          'Both sections warm, with a click every few minutes. The compressor is trying to start and shutting off. That is often the start relay or overload, a small and common part, though it can also be the compressor itself.',
          'Both sections warm and quiet at the back. Check whether the condenser fan near the compressor is turning. A failed condenser fan, a control board or a temperature sensor can stop cooling without much noise.',
          'Runs all the time but never gets cold enough. Dirty coils, a weak fan, a bad door seal or an overloaded fridge are common causes. Less often, a sealed system problem such as a refrigerant leak.',
          'Water under the crisper drawers or ice in the bottom of the freezer. A clogged defrost drain usually causes this, and it often comes with cooling problems because the same defrost system is involved.',
        ],
      },
      {
        id: 'temple-heat',
        heading: 'Central Texas heat and garage refrigerators',
        paragraphs: [
          'In Temple, summer is the hardest season on refrigerators. Higher kitchen temperatures and dusty coils add up, and a refrigerator that was barely keeping up in spring can fall behind in July.',
          'Garage refrigerators and freezers have it harder. Many standard refrigerators are not designed to run in a space that gets very hot or close to freezing, and some will warm up or stop cycling properly in those conditions. If yours only misbehaves on the hottest or coldest days, that is useful information for the technician. Some manufacturers sell garage-ready models built for wider temperature ranges.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When a warm refrigerator needs a technician',
        paragraphs: [
          'Call if the refrigerator is still warm after the checks above, if there is heavy frost on the back wall of the freezer, if it clicks but does not run, or if you see water collecting inside. These repairs need parts testing with a meter, and some need panels removed that are best left to a technician.',
          'Most of the parts behind these problems, such as fans, relays, defrost heaters, sensors and thermostats, are common and reasonable to replace. A failed compressor or a refrigerant leak is a bigger repair. On a refrigerator past about 10 to 15 years old, a good technician should help you weigh repair against replacement. Ask for that before you approve the work.',
        ],
        after: [
          'Before you pick up the phone, note the brand, the model number from the label inside the fresh-food section, and which pattern you see: freezer cold and fridge warm, clicking, or heavy frost. Telling the technician that up front points the diagnosis at the right part from the start.',
        ],
      },
    ],
    safety:
      'Unplug the refrigerator before cleaning the coils or removing any panel. Do not chip at ice with sharp tools, and do not cut or puncture any tubing. Refrigerant work requires EPA certification.',
    faqs: [
      {
        q: 'Should I unplug my refrigerator and plug it back in?',
        a: 'Unplugging it for a few minutes can reset an electronic control. If the cause is frost or a failed part, it will warm up again, so watch the temperature over the next day.',
      },
      {
        q: 'Can I defrost my refrigerator myself?',
        a: 'You can, by moving the food, unplugging it and leaving the doors open with towels down for most of a day. It may restore cooling for a while, but if the defrost system failed, the frost will come back.',
      },
      {
        q: 'Why is my freezer cold but my fridge warm?',
        a: 'Cold air for the fresh-food side usually comes from the freezer. A stopped evaporator fan, a stuck damper or frost blocking the coil cuts off that air. These are common repairs.',
      },
      {
        q: 'How long does a refrigerator take to cool down after it is fixed?',
        a: 'Often a few hours to start feeling cold, and up to 24 hours to reach a steady temperature, especially if it is full of warm food.',
      },
      {
        q: 'Is it worth repairing an old refrigerator?',
        a: 'Usually, if it is a fan, relay, defrost part or sensor. If the compressor or sealed system has failed on a refrigerator past about 10 to 15 years old, replacement often makes more sense.',
      },
    ],
    sources: [
      { name: 'USDA FSIS: Keep your food safe during emergencies', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/emergencies/keep-your-food-safe-during-emergencies' },
      { name: 'FoodSafety.gov: Food safety during a power outage', url: 'https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage' },
      { name: 'USDA FSIS: Refrigeration and food safety', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration' },
    ],
  },
  {
    slug: 'refrigerator-making-noise',
    image: '/images/blog/refrigerator-making-noise.webp',
    title: 'Refrigerator Making Noise? Which Sounds Are Normal and Which Need a Repair',
    metaTitle: 'Refrigerator Making Noise? Normal vs Problem Sounds | Temple',
    metaDescription: `Buzzing, clicking, squealing or rattling? Learn which fridge sounds are normal, which point to a fan, relay or ice maker, and when to call ${phoneDisplay}.`,
    excerpt:
      'Most refrigerator sounds are normal: a hum from the compressor, a crack during defrost, a gurgle in the tubing. A new squeal, a grinding rattle or a click with no cooling is different. Here is how to tell them apart and what each one points to.',
    published: '2026-12-03',
    updated: '2026-12-03',
    service: 'refrigerator',
    sections: [
      {
        id: 'quick-answer',
        heading: 'Is my refrigerator noise normal?',
        answer:
          'Usually, yes. Humming, soft clicks, gurgling, cracking and the thud of ice dropping are all sounds a working refrigerator makes. A noise is worth a closer look when it is new, much louder than before, constant, or comes with warm food, frost or water.',
        paragraphs: [
          'A refrigerator is full of moving parts. The compressor starts and stops, two fans push air, refrigerant flows through tubing, the defrost heater warms the coil a few times a day, and the ice maker fills and dumps. Each of those makes a sound, and newer high-efficiency models with variable-speed parts can sound different from the refrigerator you had before.',
          'The trick is to listen for change. You know how your refrigerator usually sounds. A sound you have never heard, or a familiar one that got louder, is the clue. Where it comes from and when it happens tell you most of the rest.',
        ],
      },
      {
        id: 'normal-sounds',
        heading: 'Sounds a healthy refrigerator makes',
        list: [
          'Humming or a low motor sound. The compressor and fans are running. It runs longer after you load groceries, open the doors often or on hot days.',
          'A soft click. The control or defrost timer switching the compressor or defrost heater on or off. One click, then quiet or a hum, is normal.',
          'Gurgling, bubbling or trickling. Refrigerant moving through the tubing, or melt water running to the drain pan after a defrost.',
          'Cracking or popping. The plastic liner expanding and contracting as temperatures change, most often during defrost or right after installation.',
          'Sizzling or hissing for a short time. Water dripping onto the warm defrost heater during the defrost cycle.',
          'A buzz, then a thud or clatter. The ice maker water valve filling, then cubes dropping into the bin.',
          'A whoosh when you shut the door. Air pressure evening out inside the cabinet.',
        ],
      },
      {
        id: 'sound-map',
        heading: 'Problem sounds and what they usually mean',
        paragraphs: [
          'These are the noises that tend to bring us out to a Temple kitchen. Note where the sound is coming from before you call. It narrows things down quickly.',
        ],
        table: {
          caption: 'Refrigerator noises, where they come from and the usual cause',
          head: ['What you hear', 'Where', 'Usual cause'],
          rows: [
            ['Squeal, chirp or whine that stops when the freezer door opens', 'Inside the freezer, back wall', 'Evaporator fan motor wearing out, or ice rubbing the fan blade'],
            ['Rattle, buzz or ticking near the floor', 'Bottom back, behind the kick plate', 'Condenser fan hitting dust or debris, or a loose drain pan'],
            ['Click every few minutes, no cooling', 'Bottom back, at the compressor', 'Start relay or overload failing, sometimes the compressor itself'],
            ['Loud hum or buzz that never stops', 'Bottom back', 'Compressor straining, dirty coils or a sealed system problem'],
            ['Buzz every 15 minutes or so', 'Back of the fridge, near the water line', 'Ice maker turned on with no water supply connected'],
            ['Grinding or knocking', 'Freezer or ice bin', 'Ice maker or auger motor jammed with ice'],
            ['Vibration or rattling on the cabinet', 'The whole refrigerator', 'Not level, items on top or something touching the wall'],
          ],
        },
      },
      {
        id: 'safe-checks',
        heading: 'Safe checks you can do in ten minutes',
        steps: [
          { title: 'Find the source', text: 'Stand quiet and listen at the freezer, then at the bottom back. Open the freezer door. If a squeal stops when the door opens, the evaporator fan is the source, because most fans pause when the door switch is pressed.' },
          { title: 'Clear the top and sides', text: 'Take bottles, boxes and small appliances off the top of the refrigerator. Pull it out an inch or two if it touches the wall or cabinets. Many rattles end right there.' },
          { title: 'Check the level', text: 'Set a level on a shelf, side to side and front to back. Most refrigerators should sit level side to side and tip slightly back so the doors swing shut. Turn the front leveling feet or rollers to adjust, following your owner’s manual.' },
          { title: 'Look at the ice maker', text: 'If the buzz comes every few minutes and you have no water line hooked up, turn the ice maker off with its switch or bail arm. If the ice bin is jammed with clumps, empty it.' },
          { title: 'Clean the coils and drain pan area', text: 'Unplug the refrigerator, remove the kick plate and vacuum the condenser coils and the fan area. Make sure the drain pan sits flat in its holder and nothing is touching the fan blade.' },
        ],
        after: [
          'Plug it back in and listen through a full cycle, about 30 to 60 minutes. If the noise is gone, you are done. If it is back, the part making it likely needs a technician.',
        ],
      },
      {
        id: 'when-noise-matters',
        heading: 'When a noisy fridge is also a warm fridge',
        paragraphs: [
          'A noise on its own is often just a worn fan getting louder. A noise plus a cooling problem needs attention sooner. A squealing evaporator fan that finally stops leaves the fresh-food side warm while the freezer stays cold. A clicking compressor that never starts means both sections warm up. If the temperature is climbing, our guide to a [refrigerator not cooling](/blog/refrigerator-not-cooling/) walks through protecting the food and the next checks.',
          'Water is another clue. A gurgle followed by a puddle under the crisper drawers usually means the defrost drain is clogged, which is covered in [refrigerator leaking water](/blog/refrigerator-leaking-water/). Grinding near the ice bin with no fresh cubes points to the steps in [ice maker not working](/blog/ice-maker-not-working/).',
        ],
      },
      {
        id: 'temple-summers',
        heading: 'Why fridges get louder in a Temple summer',
        paragraphs: [
          'In July and August, a refrigerator in a warm Central Texas kitchen runs much longer than it does in winter. More run time means more hum, and worn fan bearings that were quiet in spring often start to squeal once they are running most of the day.',
          'Garage refrigerators work even harder. If yours only gets loud on the hottest afternoons, mention that when you call. It helps us tell a struggling compressor from a worn fan before we arrive.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When to call us',
        paragraphs: [
          'Call if the noise comes back after the checks above, if a fan squeals or grinds, if the compressor clicks without starting, if the hum never stops, or if the noise comes with warm food, frost on the freezer back wall or water. Fan motors, start relays and ice maker parts are common repairs, and catching a worn fan before it quits can save a load of groceries.',
          'Before you call, write down the brand and the model number from the label inside the fresh-food section, where the sound comes from and when it happens: all the time, every few minutes, or only when the ice maker runs. That tells our technician which part to check first. You can also read more about [refrigerator repair in Temple](/refrigerator-repair-temple-tx/).',
        ],
      },
    ],
    safety:
      'Unplug the refrigerator before removing the kick plate, cleaning the coils or reaching near a fan. Do not chip ice away from a fan blade with a knife or screwdriver. Never open the sealed refrigerant system; that work requires EPA certification.',
    faqs: [
      {
        q: 'Why did my new refrigerator get louder than my old one?',
        a: 'Many newer models use variable-speed compressors and fans that run longer at lower speeds, and their sounds are different. Popping and cracking are also common in the first few days while the liner settles.',
      },
      {
        q: 'Why does my refrigerator buzz every few minutes?',
        a: 'If an ice maker is turned on with no water line connected, the water valve buzzes each time it tries to fill. Turn the ice maker off or connect the water. If the water is connected, the valve or ice maker may need checking.',
      },
      {
        q: 'Is a squealing refrigerator dangerous?',
        a: 'Not usually, but it is a warning. A squeal from the freezer is most often a worn evaporator fan motor. When it fails, the fresh-food section stops getting cold air.',
      },
      {
        q: 'Why is my refrigerator clicking and not cooling?',
        a: 'A click every few minutes with no cooling usually means the compressor is trying to start and shutting off. The start relay or overload is a common cause and a small part. Sometimes it is the compressor.',
      },
      {
        q: 'Can dirty coils make a refrigerator loud?',
        a: 'Yes. Dusty condenser coils make the compressor run longer and harder, and dust or debris can get into the condenser fan and make it rattle. Cleaning them is a good first step.',
      },
    ],
    sources: [
      { name: 'Whirlpool Product Help: refrigerator normal sounds and noises', url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Product_Assistance/Refrigerator_Normal_Sounds_and_Noises' },
      { name: 'GE Appliances: refrigerator normal sounds and noises', url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=15901' },
      { name: 'iFixit: refrigerator sounds and causes', url: 'https://www.ifixit.com/Wiki/Refrigerator_Sounds_and_Causes' },
    ],
  },
  {
    slug: 'washer-not-draining',
    image: '/images/blog/washer-not-draining.webp',
    title: 'Washer Not Draining? Safe Checks Before You Call for Repair',
    metaTitle: 'Washer Not Draining? 6 Safe Checks Before You Call | Temple',
    metaDescription: `Washer full of water? Check the hose, pump filter, suds and lid lock in order, learn what F21, OE and 5E codes mean, and call ${phoneDisplay} if it hums.`,
    excerpt:
      'A drum full of water is usually a clog, a kinked hose, too many suds or a worn pump. Here is how to check each one safely, in the right order, without making a bigger mess.',
    published: '2026-10-14',
    updated: '2026-10-15',
    service: 'washer',
    sections: [
      {
        id: 'short-version',
        heading: 'Washer full of water: the quick answer',
        list: [
          'Unplug the washer and get towels, a shallow pan and a bucket ready before you open anything.',
          'Check the drain hose for kinks and the drain or laundry sink for a backup.',
          'On front-loaders and some top-loaders, clean the pump filter at the bottom front.',
          'Rule out too many suds, a common cause on high-efficiency washers.',
          'If it hums but does not drain, or is silent, the pump, lid lock or control may need a technician.',
        ],
      },
      {
        id: 'before-you-start',
        heading: 'Before you open anything',
        paragraphs: [
          'Turn the washer off and unplug it. If you will be moving it or touching hoses, close the hot and cold water valves behind it too.',
          'Expect water. On a front-loader, a drum full of water drains out through the small access door at the bottom front, often a gallon or more, so put down towels and a shallow pan. On a top-loader, you can bail water out of the tub with a cup and a bucket before you start looking at the drain.',
          'Take the clothes out, wring them into the tub or a sink, and set them aside. A heavy wet load makes every other step harder.',
        ],
      },
      {
        id: 'checks',
        heading: 'Washer drain checks, in order',
        list: [
          'Drain hose. Pull the washer out a few inches and look behind it. A hose that is kinked, crushed against the wall or clogged will stop drainage. Straighten it and check that water can flow through it.',
          'How the hose sits in the drain. The hose should hook into the standpipe or laundry sink without being pushed too far in or taped tight. Whirlpool’s guidance, for example, calls for an air gap around the hose and limits on how deep it goes into the standpipe. Your installation manual gives the numbers for your model.',
          'The house drain. If water backs up out of the standpipe or the laundry sink is slow, the clog is in the house plumbing, not the washer. That is a job for a plumber.',
          'Pump filter. Most front-loaders and some top-loaders have a filter behind a small door at the bottom front. Drain the water through the small hose if there is one, then unscrew the filter slowly. Socks, coins, hair ties and lint are common finds. Clean it, put it back hand tight and check that it does not drip.',
          'Suds. Too much detergent, or regular detergent in a high-efficiency washer, makes suds the washer cannot pump out. Many machines pause, add rinses or show a code such as SUD or Sd. Run a rinse and spin with no detergent, and use only measured HE detergent from then on.',
          'Lid or door lock. Many washers will not drain or spin unless they can confirm the lid or door is locked. Listen for a click when the cycle starts. If there is no click, the lock or its switch may have failed.',
        ],
      },
      {
        id: 'sounds-and-codes',
        heading: 'What the sounds and codes tell you',
        paragraphs: [
          'Humming with no water moving usually means the drain pump is jammed or its motor has failed. Something caught in the pump, like a sock or a coin, is common. Stop the cycle; running a jammed pump can burn out the motor.',
          'Silence when it should be draining often means the pump is not getting power. That points to the lid lock, the control board or the wiring between them.',
          'A drain error code, such as F21, OE, 5E or a code with “drain” in its description, is the washer telling you it timed out waiting for the water to leave. The exact code depends on the brand and model, so check your manual or the manufacturer’s support site. A code narrows the search, and testing confirms which part failed.',
          'Water drains but clothes are still soaking wet. The washer may not be reaching full spin. An unbalanced load, an unlevel washer, a worn belt or drive part, or a lid lock that will not stay engaged can all cause it, and the checks for [a washer that drains but won\'t spin](/blog/washer-not-spinning/) pick up from there.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When a washer that won’t drain needs a technician',
        paragraphs: [
          'Call if the hose, the house drain and the filter are all clear and the washer still will not drain, if it hums or stays silent at the drain step, or if the lid or door will not lock. Those point to the pump, the lock, the control or the wiring, and they need testing with a meter.',
          'A washer that will not drain is usually worth repairing. Drain pumps, lid locks and lid switches are common parts, and replacing one is a much smaller job than replacing the washer. On an older machine, a failed transmission or worn tub bearings are the main cases where replacement starts to make more sense.',
        ],
        after: [
          'Calling about the washer? Mention the brand, the model number from the label around the door or under the lid, top-load or front-load, any code on the display, and whether it hums or stays silent at the drain step.',
        ],
      },
    ],
    safety:
      'Always unplug the washer before opening the filter access, moving it or reaching into the tub. Close the water valves before disconnecting any hose. Do not reach into the drain pump opening with the power on.',
    faqs: [
      {
        q: 'Can I run another cycle to get the water out?',
        a: 'Try a drain and spin cycle once. If it hums and does nothing, stop. Running a jammed pump can burn out the motor.',
      },
      {
        q: 'Why does my front-load washer have a little door at the bottom?',
        a: 'That is the pump filter access. It catches coins, socks and lint before they reach the drain pump. Cleaning it every few months helps prevent drain problems.',
      },
      {
        q: 'Can too much detergent stop a washer from draining?',
        a: 'Yes. Excess suds can stop a high-efficiency washer from pumping out water. Run a rinse and spin with no detergent and measure HE detergent carefully going forward.',
      },
      {
        q: 'Why will my top-load washer not drain until I lift the lid?',
        a: 'Many top-loaders lock the lid before draining and spinning. If the lock or lid switch is failing, the washer may stop at the drain step. It is a common part to replace.',
      },
      {
        q: 'Is a washer that won’t drain worth repairing?',
        a: 'Usually, yes. Drain pumps and lid locks are common parts. Replacement makes more sense mainly when an older washer also has a failed transmission or worn tub bearings.',
      },
    ],
    sources: [
      { name: 'Whirlpool Product Help: washer not draining or spinning troubleshooting guide', url: 'https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide' },
      { name: 'Whirlpool Product Help: not draining, front load washer', url: 'https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Cycle_Concerns/Not_Draining/Not_Draining_-_Front_Load_Washer' },
      { name: 'Whirlpool Product Help: excessive suds in a front load washer', url: 'https://producthelp.whirlpool.com/Laundry/Washers/Washer_Tips_and_Tricks/Excessive_Suds_in_a_Front_Load_Washer' },
    ],
  },
  {
    slug: 'dryer-not-heating',
    image: '/images/blog/dryer-not-heating.webp',
    title: 'Dryer Not Heating? Safe Checks and When to Call a Technician',
    metaTitle: 'Dryer Not Heating? Gas and Electric Dryer Checks | Temple TX',
    metaDescription: `Dryer spins but blows cold air? Check the double breaker, gas valve and vent first, then see which part failed: element, fuse or igniter. Call ${phoneDisplay}.`,
    excerpt:
      'Most no-heat dryers come down to power, airflow or one failed heating part. Here is how to tell which, what is safe to check yourself, and when to stop and call.',
    published: '2026-10-14',
    updated: '2026-10-15',
    service: 'dryer',
    sections: [
      {
        id: 'short-version',
        heading: 'No heat: the quick answer',
        list: [
          'Electric dryer: check both halves of the double breaker. One can trip and leave the drum turning with no heat.',
          'Gas dryer: make sure the gas shutoff valve behind the dryer is open.',
          'Check the cycle setting, clean the lint screen and feel for strong warm air at the outside vent.',
          'A clogged vent often causes the no-heat problem, so clear it before replacing parts.',
          'If power, gas and airflow are fine and there is still no heat, a heating part has failed and a technician should test it.',
        ],
      },
      {
        id: 'quick-checks',
        heading: 'Quick checks you can do safely',
        list: [
          'Breakers (electric dryers). An electric dryer runs on a 240-volt circuit with a double breaker. One half runs the motor and the other the heat, so one half can trip while the drum still turns and the light works. Switch the breaker fully off, then back on. If you have fuses, check both.',
          'Gas supply (gas dryers). A gas dryer will tumble but not heat if the gas valve is closed. The valve is open when its handle is parallel to the gas pipe. If other gas appliances are not working either, call your gas provider.',
          'Cycle and settings. Make sure the dryer is not on air fluff, a no-heat setting or a delicate cycle that runs very low heat.',
          'Lint screen and housing. Clean the screen, then shine a flashlight into the slot it sits in. Lint packed below the screen restricts airflow.',
          'Outside vent. Run the dryer and go outside. You should feel strong, warm air at the vent hood, and the flap should open fully. Weak airflow means the vent is restricted.',
        ],
      },
      {
        id: 'why-vents-matter',
        heading: 'Why the vent matters so much',
        paragraphs: [
          'A dryer has safety devices that cut the heat when it gets too hot inside. A clogged vent traps hot air, so the dryer overheats and those devices shut the heat off. On many electric dryers, repeated overheating eventually blows a one-time thermal fuse, and the dryer stops heating altogether.',
          'That is why a vent problem so often shows up as a no-heat problem. Replacing the fuse or heating part without clearing the vent usually means it fails again, so a long or neglected run is worth a [professional dryer vent cleaning](/dryer-vent-cleaning-temple-tx/) before any part is swapped.',
          'Long vent runs, crushed foil or plastic transition hoses behind the dryer, and bird nests or lint in the outside hood are the usual culprits. The U.S. Fire Administration recommends rigid or flexible metal venting and warns against plastic or foil vents, which can sag and trap lint.',
        ],
      },
      {
        id: 'parts',
        heading: 'The parts that usually fail',
        paragraphs: [
          'Electric dryers: the heating element, the thermal fuse, the high-limit thermostat or the cycling thermostat. A broken element coil is common. A blown thermal fuse often means the dryer overheated, which points back to the vent.',
          'Gas dryers: the igniter, the flame sensor or the gas valve coils. A common pattern is a dryer that heats for a while, then goes cold mid-cycle as the valve coils weaken. If the igniter glows but the burner never lights, the coils or the flame sensor are likely suspects.',
          'Each part can be tested with a meter. A careful technician tests them in order and replaces only what failed, then checks airflow so the new part is not the next to go. Ask the technician how they will confirm which part failed before any part is replaced.',
        ],
      },
      {
        id: 'takes-too-long',
        heading: 'If it heats but takes too long',
        paragraphs: [
          'A dryer that is warm but needs two cycles almost always has an airflow problem. Clean the lint screen, check the hose behind the dryer for kinks and have the vent run cleaned.',
          'Other causes are overloading the drum, clothes coming out of the washer too wet because it is not spinning fully, or a moisture sensor coated with residue from dryer sheets that ends cycles early. You can clean the sensor bars inside the drum with a little rubbing alcohol on a cloth.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When a cold dryer needs a technician',
        paragraphs: [
          'Call when the breakers, gas supply and airflow are fine and there is still no heat, or when it heats for a while and then goes cold.',
          'Stop using the dryer and call right away if it smells like burning, the top or sides feel very hot, or you see scorch marks on clothes. If you smell gas, do not switch anything on or off. Leave the house and call your gas provider or 911 from outside.',
        ],
        after: [
          'On the call, give the brand, the model number from the door frame or back panel, gas or electric, and what you have ruled out: breaker, gas valve, lint screen and outside vent. If it heats and then goes cold, say so, because that pattern narrows the parts to test.',
        ],
      },
    ],
    safety:
      'Unplug an electric dryer before removing any panel. For a gas dryer, close the gas valve before moving it. If you smell gas, leave the house and call your gas provider from outside.',
    faqs: [
      {
        q: 'Why does my dryer spin but not heat?',
        a: 'On electric dryers, a tripped half of the double breaker is common, followed by a failed heating element or thermal fuse. On gas dryers, a closed gas valve, the igniter or the gas valve coils. A clogged vent often causes the failure in the first place.',
      },
      {
        q: 'How long should a normal load take to dry?',
        a: 'Around 40 to 60 minutes for a typical mixed load. If it regularly takes two cycles, check the vent first.',
      },
      {
        q: 'Can a clogged vent stop a dryer from heating?',
        a: 'Yes. A clogged vent makes the dryer overheat, and its safety devices shut off the heat. Repeated overheating can blow the thermal fuse.',
      },
      {
        q: 'My gas dryer heats, then goes cold. What is wrong?',
        a: 'That pattern often points to the gas valve coils or the flame sensor. A technician can test them and confirm which part failed.',
      },
      {
        q: 'Can a dryer vent catch fire?',
        a: 'Yes. Lint is very flammable, and failure to clean is a leading cause of home dryer fires according to the U.S. Fire Administration. Clean the lint filter every load and keep the vent clear.',
      },
    ],
    sources: [
      { name: 'Whirlpool Product Help: dryer is not heating', url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Dryer_is_Not_Heating' },
      { name: 'Whirlpool Product Help: not heating, gas dryer', url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Dryer/Operation/Not_Heating/Not_Heating_-_Gas_Dryer' },
      { name: 'U.S. Fire Administration: clothes dryer fire safety', url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf' },
      { name: 'U.S. Fire Administration: clothes dryer fires in residential buildings', url: 'https://www.usfa.fema.gov/downloads/pdf/statistics/v13i7.pdf' },
    ],
  },
  {
    slug: 'repair-or-replace-appliance',
    image: '/images/blog/repair-or-replace-appliance.webp',
    title: 'Repair or Replace an Appliance? A Practical Way to Decide',
    metaTitle: 'Repair or Replace an Appliance? Use the 50% Rule | Temple TX',
    metaDescription: `Is a broken fridge, washer or dryer worth fixing? Weigh age and what failed with the 50 percent rule and lifespans. Want a diagnosis? Call ${phoneDisplay}.`,
    excerpt:
      'Two questions settle most repair-or-replace decisions: how old is the appliance, and what exactly failed? Here is how to weigh them, appliance by appliance.',
    published: '2026-10-14',
    updated: '2026-10-15',
    service: 'general',
    sections: [
      {
        id: 'short-version',
        heading: 'Repair or replace: the quick answer',
        list: [
          'Find out exactly what failed before deciding anything. A diagnosis turns a guess into a real choice.',
          'Compare the appliance’s age with its typical lifespan.',
          'Use the 50 percent rule as a starting point: if the repair costs more than half of a comparable new appliance and the unit is past the middle of its life, replacement deserves a serious look.',
          'Common wear parts such as pumps, belts, fans, relays and heating elements are usually worth replacing at almost any age.',
          'Sealed system failures, transmissions and cracked tubs on older appliances are the usual tipping points toward replacement.',
        ],
      },
      {
        id: 'rule',
        heading: 'The 50 percent rule, and its limits',
        paragraphs: [
          'The rule is simple. If a repair costs more than half the price of a comparable new appliance, and the appliance is past the middle of its expected life, replacement is usually the better use of money. If either of those is not true, repair usually wins.',
          'It is a rule of thumb, not a law. A high-end refrigerator, a pro-style range or a matched laundry pair can cost so much to replace that repair makes sense well past the halfway mark. On the other hand, a basic appliance near the end of its life with a second major problem coming may not be worth even a moderate repair.',
          'The most important input is the diagnosis. Until you know which part failed, any decision is a guess, though the [appliance repair cost estimator](/appliance-repair-cost-estimator/) can show the rough cost level for your symptom while you wait.',
        ],
      },
      {
        id: 'lifespans',
        heading: 'Typical lifespans',
        list: [
          'Refrigerator: about 10 to 15 years',
          'Freezer: about 10 to 20 years',
          'Washer: about 10 to 13 years',
          'Dryer: about 10 to 13 years',
          'Dishwasher: about 9 to 12 years',
          'Range or oven: about 13 to 15 years',
          'Over-the-range microwave: about 7 to 10 years',
        ],
        after: [
          'These ranges line up with estimates published by the National Association of Home Builders, which put refrigerators and dryers around 13 years, ranges around 15, washers around 10 and dishwashers around 9. Use, maintenance, installation and climate all move the numbers. A well-kept appliance can go well past them.',
        ],
      },
      {
        id: 'by-appliance',
        heading: 'Usually worth fixing, and closer calls',
        paragraphs: [
          'Refrigerators and freezers. Usually worth fixing: fans, start relays, defrost heaters and thermostats, sensors, water valves and ice makers. Closer call: a failed compressor or a refrigerant leak on a unit past about 10 years old.',
          'Washers. Usually worth fixing: drain pumps, lid locks and switches, belts, couplers and suspension parts. Closer call: a failed transmission or worn tub bearings on an older machine.',
          'Dryers. Usually worth fixing: heating elements, thermal fuses, thermostats, igniters, belts, rollers and idler pulleys. Dryers are simple machines, and most repairs make sense. Closer call: a worn drum and a failed motor and control at the same time.',
          'Dishwashers. Usually worth fixing: drain pumps, inlet valves, door latches, seals and heating elements. Closer call: a rusted tub, broken racks and a failed control board together.',
          'Ranges and ovens. Usually worth fixing: bake and broil elements, igniters, temperature sensors, surface elements and switches. Closer call: a cracked glass cooktop or a discontinued control board on an older range.',
        ],
      },
      {
        id: 'other',
        heading: 'Other things to weigh',
        list: [
          'Parts availability. For older or less common models, ask whether the part is still made. A discontinued part can decide the question for you.',
          'Recalls. Look up the model and serial number at cpsc.gov. A recall remedy is handled by the manufacturer.',
          'Energy use. Refrigerators and freezers run around the clock, so a very old unit can cost noticeably more to run than a newer one.',
          'Installation. Replacing a built-in dishwasher, an over-the-range microwave or a gas appliance adds installation and haul-away on top of the purchase.',
          'Timing. A repair is often faster than ordering, delivering and installing a new appliance, which matters when the refrigerator is full of food.',
        ],
      },
      {
        id: 'questions',
        heading: 'Questions to ask the technician',
        list: [
          'What exactly failed, and why did it fail?',
          'What does the repair involve, start to finish?',
          'Is anything else close to failing?',
          'Are parts still available for this model?',
          'Would you repair this one if it were yours?',
        ],
        after: [
          'A good technician should answer all five plainly, including telling you when a repair does not make sense. Also ask about pricing before the repair starts.',
        ],
      },
    ],
    safety: 'Leave sealed refrigeration, gas and high-voltage microwave work to a qualified technician. Unplug any appliance before looking inside it.',
    faqs: [
      {
        q: 'Is it worth repairing a 10-year-old washer?',
        a: 'If it is a pump, lid lock, belt or suspension part, usually yes. A failed transmission or tub bearings at that age is a closer call.',
      },
      {
        q: 'Is it worth repairing a refrigerator compressor?',
        a: 'On a newer refrigerator, often yes. On a refrigerator past about 10 years old, replacement usually makes more sense.',
      },
      {
        q: 'Do new appliances last as long as old ones?',
        a: 'Published estimates suggest some appliances last a little less than they used to. Newer models have more electronics, but they also use less energy and water.',
      },
      {
        q: 'Should I repair or replace a dryer?',
        a: 'Usually repair. Most dryer failures are heating parts, fuses, belts or rollers, which are reasonable repairs on most dryers.',
      },
      {
        q: 'What if I am not sure the repair is worth it?',
        a: 'Ask for the diagnosis and the answers to the questions above, then decide. You do not have to approve a repair on the spot.',
      },
    ],
    sources: [
      { name: 'ConsumerAffairs: appliances really don’t last as long as they used to (NAHB estimates)', url: 'https://www.consumeraffairs.com/news/appliances-really-dont-last-as-long-as-they-used-to-021715.html' },
      { name: '2-10 Home Buyers Warranty: why appliances don’t last', url: 'https://www.2-10.com/helpcenter/why-appliances-dont-last/' },
      { name: 'U.S. Consumer Product Safety Commission: recalls', url: 'https://www.cpsc.gov/Recalls' },
    ],
  },
  {
    slug: 'how-often-clean-dryer-vent',
    image: '/images/blog/how-often-clean-dryer-vent.webp',
    title: 'How Often Should You Clean a Dryer Vent? Signs, Steps and Safety',
    metaTitle: 'How Often to Clean a Dryer Vent: 7 Clog Signs | Temple TX',
    metaDescription: `Clothes taking two cycles to dry? How often to clean a dryer vent, 7 signs it is clogged, safe DIY steps and when to get help in Temple. Call ${phoneDisplay}.`,
    excerpt:
      'At least once a year for most homes, sooner if drying is slowing down. Here are the warning signs, the safe steps you can take yourself and when to get help.',
    published: '2026-10-14',
    updated: '2026-10-15',
    service: 'dryer',
    sections: [
      {
        id: 'short-version',
        heading: 'Dryer vents: the quick answer',
        list: [
          'Clean the lint screen before or after every load.',
          'Clean the vent at least once a year, or sooner if clothes are taking longer to dry.',
          'Use rigid or flexible metal venting, not plastic or thin foil.',
          'Check that the outside flap opens fully when the dryer runs.',
          'Long runs through attics or to the roof are best left to a vent cleaning service.',
        ],
      },
      {
        id: 'why-it-matters',
        heading: 'Why the vent matters',
        paragraphs: [
          'A dryer pushes hot, damp air and fine lint out through the vent. When lint builds up, the air cannot escape. The dryer runs longer, gets hotter and works harder, and lint is very flammable.',
          'Fire safety agencies are blunt about it. The National Fire Protection Association and the U.S. Fire Administration both list failure to clean as the leading cause of home dryer fires.',
          'A clogged vent is also hard on the dryer itself. It is one of the most common reasons a heating element, thermal fuse or thermostat fails, which is why a no-heat repair often starts with the vent.',
        ],
      },
      {
        id: 'how-often',
        heading: 'How often to clean it',
        paragraphs: [
          'NFPA guidance is to clean lint out of the vent pipe at least once a year, or sooner if drying takes longer than usual. That is a good baseline for most Temple homes.',
          'Some homes need it more often. Large households that run the dryer every day, homes with pets, and long vent runs with several bends collect lint faster. For those, checking every six months is reasonable.',
          'The lint screen is a separate job. Clean it before or after every load. It takes seconds and is the most useful habit for both safety and dryer life.',
        ],
      },
      {
        id: 'signs',
        heading: 'Signs the vent is clogged',
        list: [
          'Clothes take more than one cycle to dry.',
          'The dryer, the clothes or the laundry room gets very hot.',
          'Clothes come out hot but still damp.',
          'The outside vent flap barely opens, or you feel weak airflow outside.',
          'There is lint around the outside vent hood or behind the dryer.',
          'You notice a hot or burning smell.',
          'The dryer has blown a thermal fuse or stopped heating.',
        ],
        after: [
          'If you smell burning, stop the dryer, unplug it and do not use it again until the vent and dryer have been checked.',
        ],
      },
      {
        id: 'diy',
        heading: 'What you can safely do yourself',
        list: [
          'Unplug the dryer before moving it. On a gas dryer, also close the gas valve and be careful not to strain the gas line.',
          'Pull the dryer out and disconnect the transition hose between the dryer and the wall.',
          'Replace white plastic or thin foil accordion hoses with semi-rigid or rigid metal. Plastic and foil can sag, crush and trap lint.',
          'Clean the hose and the first few feet of the wall duct with a dryer vent brush kit.',
          'Go outside and clear lint, nests or debris from the vent hood. Make sure the flap swings freely.',
          'Reconnect with metal clamps or foil tape made for ducts. Avoid sheet-metal screws through the duct, which catch lint.',
          'Push the dryer back without crushing the hose, then run it and feel for strong airflow outside.',
        ],
      },
      {
        id: 'call-a-pro',
        heading: 'When to call a professional',
        paragraphs: [
          'Long vent runs through an attic, up to the roof or under a floor are hard to clean well with a household brush kit, and roof work has its own risks. A dryer vent cleaning service has longer rods, blowers and cameras for those runs.',
          'Call an appliance technician if the vent is clear and the dryer still runs hot, takes too long or will not heat, or if you see lint inside the dryer cabinet near the heating element or burner. Those point to parts inside the dryer that need testing.',
        ],
      },
    ],
    safety:
      'Never run a dryer without the lint screen in place, and do not leave it running when you leave home or go to bed. If you see lint inside the cabinet near the burner or element, stop using the dryer until it is cleaned.',
    faqs: [
      {
        q: 'How often should a dryer vent be cleaned?',
        a: 'At least once a year for most homes, and sooner if drying takes longer than usual. Homes with heavy use, pets or long vent runs may need it every six months.',
      },
      {
        q: 'Does a clogged vent damage the dryer?',
        a: 'Yes. It makes the dryer run hotter and longer, which wears out heating parts, thermal fuses, thermostats and belts.',
      },
      {
        q: 'What kind of dryer vent hose should I use?',
        a: 'Rigid or flexible metal. Avoid plastic and thin foil accordion hoses, which can sag, crush and trap lint.',
      },
      {
        q: 'Can I vent a dryer indoors?',
        a: 'Not a gas dryer, ever. Electric dryers should also vent outside unless they are a ventless condenser or heat pump model designed for it.',
      },
      {
        q: 'Do dryer sheets clog the vent?',
        a: 'They can leave a film on the lint screen that reduces airflow. Wash the screen with warm soapy water every so often and let it dry fully before putting it back.',
      },
    ],
    sources: [
      { name: 'NFPA clothes dryer safety tips (via Massachusetts)', url: 'https://www.mass.gov/doc/nfpa-clothes-dryer-safety-brochure/download' },
      { name: 'U.S. Fire Administration: clothes dryer fire safety', url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf' },
      { name: 'Consumer Reports: how to prevent dryer fires', url: 'https://www.consumerreports.org/clothes-dryer/how-to-prevent-dryer-fires/' },
    ],
  },
  {
    slug: 'dishwasher-drainage-problems',
    image: '/images/blog/dishwasher-drainage-problems.webp',
    title: 'Dishwasher Not Draining? Common Causes and Safe Checks',
    metaTitle: 'Dishwasher Not Draining? Filter, Hose, Pump Checks | Temple',
    metaDescription: `Standing water in the dishwasher? Clean the filter, check the disposal plug, high loop and air gap, decode E24 and E25, and call ${phoneDisplay} if it hums.`,
    excerpt:
      'Standing water usually comes down to the filter, the drain hose, the garbage disposal or the pump. Here is how to check them in order, and what to leave to a technician.',
    published: '2026-10-14',
    updated: '2026-10-15',
    service: 'dishwasher',
    sections: [
      {
        id: 'short-version',
        heading: 'Standing water: the quick answer',
        list: [
          'A little water under the filter is normal. A pool covering the tub floor is not.',
          'Clean the filter first. It fixes a lot of drainage complaints.',
          'Run the garbage disposal, and on a new disposal make sure the knockout plug was removed.',
          'Check the drain hose under the sink for kinks and a proper high loop, and clear the air gap if you have one.',
          'If it hums at the end of the cycle and still will not drain, the drain pump likely needs a technician.',
        ],
      },
      {
        id: 'normal',
        heading: 'How much water is normal?',
        paragraphs: [
          'Many dishwashers keep a small amount of water in the sump, the low area under the filter, to keep seals from drying out. If you only see a little water down in that area, it may be normal.',
          'Standing water across the floor of the tub, dirty water left after a cycle, or a sour smell are signs the dishwasher is not draining properly. If a cycle was interrupted by a power blip or someone opening the door, run a short cycle or a drain cycle once before troubleshooting.',
        ],
      },
      {
        id: 'before-you-start',
        heading: 'Before you reach into the tub',
        paragraphs: [
          'Turn off the dishwasher’s power at the breaker or unplug it under the sink. Lay towels on the floor in front of it.',
          'Bail out standing water with a cup and a small bowl, then soak up the rest with a sponge or towel. Watch for broken glass in the bottom of the tub and in the filter.',
        ],
      },
      {
        id: 'checks',
        heading: 'Dishwasher drain checks, easiest first',
        list: [
          'Filter. Twist out the filter assembly under the lower spray arm and rinse it under the tap. Scrub mesh screens gently with a soft brush. Food, labels, seeds and glass collect here. Cleaning it about once a month is a good habit.',
          'Garbage disposal. If the dishwasher drains into a disposal, run the disposal for a few seconds to clear it. If the disposal itself hums or jams, sort that out first; the usual fixes are part of [garbage disposal repair in Temple](/garbage-disposal-repair-temple-tx/). On a newly installed disposal, the knockout plug inside the dishwasher inlet may still be in place. Whirlpool suggests pushing a pencil into the inlet: if it goes in about three inches, the plug is gone.',
          'Sink drain. If the kitchen sink is slow or backs up, the clog is in the house plumbing, and the dishwasher cannot drain into it. Clear the sink drain first.',
          'The drain hose. Look under the sink for a hose that is kinked, crushed by stored items or sagging below the drain connection. Most installations call for a high loop, with the hose secured up under the counter so sink water cannot flow back into the dishwasher.',
          'Air gap. Some kitchens have a small cylinder on the sink deck next to the faucet. Pull or twist off the cap and clear any debris inside. Air gaps are required in some areas and optional in others.',
        ],
      },
      {
        id: 'codes-and-sounds',
        heading: 'Drain codes and sounds',
        paragraphs: [
          'Many dishwashers show a code when water does not leave in the expected time. Bosch, for example, uses codes such as E24 and E25 for drain problems, and other brands use their own codes or flashing light patterns. Check your manual or the manufacturer’s support site for your model.',
          'Humming at the drain step with no water moving usually means the drain pump is jammed, often by glass or a seed, or its motor has failed. Silence at the drain step can point to the pump not getting power, a control or a wiring issue. A grinding or rattling sound can mean something is caught in the pump impeller.',
        ],
      },
      {
        id: 'pump',
        heading: 'When it is the pump',
        paragraphs: [
          'If the filter, disposal, sink drain, hose and air gap are all clear and the dishwasher still will not drain, the drain pump is the most likely cause. Some pumps can be cleared of debris; others need to be replaced. Either way, it involves removing panels and working near wiring and water, which is best left to a technician.',
          'A failed drain pump is usually a reasonable repair. Replacement starts to make more sense mainly when an older dishwasher also has a rusted tub, broken racks or a failed control board.',
        ],
      },
      {
        id: 'prevent',
        heading: 'Preventing drainage problems',
        list: [
          'Scrape plates into the trash before loading. You do not need to rinse them, but large food scraps clog the filter.',
          'Clean the filter about once a month, more often if you rarely scrape plates.',
          'Run the garbage disposal before starting the dishwasher.',
          'In homes with hard water, use rinse aid and run a dishwasher cleaner every month or two to keep mineral scale out of the sump and drain path.',
          'Keep stored items under the sink from crushing the drain hose.',
        ],
      },
    ],
    safety:
      'Turn off power at the breaker or unplug the dishwasher before reaching into the sump or working under the sink. Watch for broken glass in the filter and sump. Never pour chemical drain cleaner into a dishwasher.',
    faqs: [
      {
        q: 'Can I use drain cleaner in my dishwasher?',
        a: 'No. Chemical drain cleaners can damage pump seals and plastic parts, and they are dangerous if they splash back. Clear the filter and check the hose instead.',
      },
      {
        q: 'Why does my dishwasher drain into the sink?',
        a: 'A clog in the sink drain or disposal lets water back up. A missing high loop in the drain hose can also let water flow the wrong way. Clear the sink drain first, then check the hose.',
      },
      {
        q: 'Why will my new dishwasher not drain?',
        a: 'On a new installation, a common cause is a garbage disposal knockout plug that was never removed, or a kinked drain hose behind the dishwasher. Check both before calling.',
      },
      {
        q: 'How often should I clean the dishwasher filter?',
        a: 'About once a month for most households, and more often if you do not scrape plates before loading.',
      },
      {
        q: 'Is a dishwasher that won’t drain worth repairing?',
        a: 'Most of the time. A drain pump is a common part. Replacement makes more sense mainly when an older dishwasher has several problems at once.',
      },
    ],
    sources: [
      { name: 'Whirlpool Product Help: not draining, newly installed dishwasher', url: 'https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Cycle_Concerns/Not_Draining%2F%2FWater_Remains/Not_Draining_-_Newly_Installed_-_Dishwasher' },
      { name: 'Bosch: dishwasher error codes', url: 'https://www.bosch-home.com/us/owner-support/dishwashers/error-codes' },
      { name: 'iFixit: dishwasher not draining', url: 'https://www.ifixit.com/Wiki/Dishwasher_Not_Draining' },
    ],
  },
];

export const postHref = (p: Post) => `/blog/${p.slug}/`;
