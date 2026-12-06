console.log('☁️ Pokeroll says hello!')

type PokemonAttributeName = 'strength' | 'dexterity' | 'vitality' | 'special' | 'insight'
type PokemonAttributes = Partial<Record<PokemonAttributeName, number>>

type PokemonSkillNames =
  | 'brawl'
  | 'channel'
  | 'clash'
  | 'evasion'
  | 'alert'
  | 'athletic'
  | 'nature'
  | 'stealth'
  | 'charm'
  | 'etiquette'
  | 'intimidate'
  | 'perform'
type PokemonSkills = Partial<Record<PokemonSkillNames, number>>

type PokemonSocialAttributeName = 'tough' | 'cool' | 'beauty' | 'cute' | 'clever'
type PokemonSocialAttributes = Partial<Record<PokemonSocialAttributeName, number>>

type PokemonResourceName = 'will'

type PokemonResources = Record<PokemonResourceName, number>

type PokemonRollStat = PokemonSkillNames | PokemonAttributeName | PokemonSocialAttributeName | PokemonResourceName

type PokemonType =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy'

type PokemonMove = { name: string; type: string; accuracy: number; damage: number; effects: string }

function getPokemonAttributes(sheet: Element): PokemonAttributes | undefined {
  const attributeListContainer = getParentElementFromChildLabel(sheet, 'Attributes')?.parentElement

  if (!attributeListContainer) {
    console.error('No attribute box found')
    return
  }

  const pokemonAttributes: PokemonAttributes = {}
  const attributeContainers = Array.from(attributeListContainer.querySelectorAll(':scope > div'))
  attributeContainers.forEach((node) => {
    const attributeNameNode = node.children[0]
    const attributeDotsNode = node.children[1]

    if (!attributeNameNode || !attributeDotsNode) return
    if (!attributeDotsNode.querySelector('.rounded-full:is(.bg-pokerole-black, .bg-white)')) return

    // Structure of attribute circles is div > div > div with bg-pokerole-black token class
    // So we need to drill to get it
    const attributeAmount = Array.from(attributeDotsNode.children).reduce((accumulator, attributeNode) => {
      const attributeCircle = attributeNode.children[0]
      if (!attributeCircle) return accumulator

      const isAttributeChecked = attributeCircle?.classList.contains('bg-pokerole-black')
      if (isAttributeChecked) return accumulator + 1

      return accumulator
    }, 0)

    const attributeName = attributeNameNode.textContent.trim().toLowerCase()
    if (['strength', 'dexterity', 'vitality', 'special', 'insight'].includes(attributeName)) {
      pokemonAttributes[attributeName as PokemonAttributeName] = attributeAmount
    }
  })

  return pokemonAttributes
}

function getPokemonSkills(sheet: Element): PokemonSkills | undefined {
  const skillsListContainer = getParentElementFromChildLabel(sheet, 'Skills')?.nextElementSibling

  if (!skillsListContainer) {
    console.error('No skills box found')
    return
  }

  const pokemonSkills: PokemonSkills = {}

  const skillContainers = Array.from(skillsListContainer.querySelectorAll(':scope > div'))
  skillContainers.forEach((node) => {
    const skillNameNode = node.children[0]
    const skillDotsNode = node.children[1]

    if (!skillNameNode || !skillDotsNode) return
    if (!skillDotsNode.querySelector('.rounded-full:is(.bg-pokerole-black, .bg-white)')) return

    // Structure of attribute circles is div > div > div with bg-pokerole-black token class
    // So we need to drill to get it
    const skillAmount = Array.from(skillDotsNode.children).reduce((accumulator, attributeNode) => {
      const skillCircle = attributeNode.children[0]
      if (!skillCircle) return accumulator

      const isSkillChecked = skillCircle?.classList.contains('bg-pokerole-black')
      if (isSkillChecked) return accumulator + 1

      return accumulator
    }, 0)

    let skillName = skillNameNode.textContent.trim().toLowerCase()
    if (skillName === 'allure') skillName = 'charm'

    if (
      [
        'brawl',
        'channel',
        'clash',
        'evasion',
        'alert',
        'athletic',
        'nature',
        'stealth',
        'charm',
        'etiquette',
        'intimidate',
        'perform',
      ].includes(skillName)
    ) {
      pokemonSkills[skillName as PokemonSkillNames] = skillAmount
    }
  })

  return pokemonSkills
}

function getPokemonSocialAttributes(sheet: Element): PokemonSocialAttributes | undefined {
  const socialListContainer = getParentElementFromChildLabel(sheet, 'Socials')?.parentElement

  if (!socialListContainer) {
    console.error('No social attribute box found')
    return
  }

  const pokemonSocialAttributes: PokemonSocialAttributes = {}

  const socialAttributeContainers = Array.from(socialListContainer.querySelectorAll(':scope > div'))

  socialAttributeContainers.forEach((node) => {
    const socialAttributeNameNode = node.children[0]
    const socialAttributeDotsNode = node.children[1]

    if (!socialAttributeNameNode || !socialAttributeDotsNode) return
    if (!socialAttributeDotsNode.querySelector('.rounded-full:is(.bg-pokerole-black, .bg-white)')) return

    const socialAttributeAmount = Array.from(socialAttributeDotsNode.children).reduce((accumulator, attributeNode) => {
      const socialAttributeCircle = attributeNode.children[0]

      if (!socialAttributeCircle) return accumulator

      const isChecked = socialAttributeCircle.classList.contains('bg-pokerole-black')

      return isChecked ? accumulator + 1 : accumulator
    }, 0)

    const socialAttributeName = socialAttributeNameNode.textContent.trim().toLowerCase()

    if (['tough', 'cool', 'beauty', 'cute', 'clever'].includes(socialAttributeName)) {
      pokemonSocialAttributes[socialAttributeName as PokemonSocialAttributeName] = socialAttributeAmount
    }
  })

  return pokemonSocialAttributes
}

function getPokemonResources(sheet: Element): PokemonResources | undefined {
  const willLabelContainer = getParentElementFromChildLabel(sheet, 'Will')

  if (!willLabelContainer) {
    console.error('No Will container found')
    return
  }

  const resourceContainer = willLabelContainer.parentElement
  const maxNode = resourceContainer?.children[1]?.children[0]

  if (!maxNode?.textContent) {
    console.error('Could not find Will maximum')
    return
  }

  const maximum = maxNode.textContent.split('Max:')[1]?.trim()

  if (!maximum || !/^\d+$/.test(maximum)) {
    console.error('Could not parse Will maximum')
    return
  }

  return {
    will: Number(maximum),
  }
}

function getPokemonMoveset(sheet: Element, container: Element = sheet): PokemonMove[] {
  // Pokeroledex doesn't have a container with id for moves
  // A distinguisher I could see is that the extended moves have a lighter version of the type
  // that seems to be exclusive to them. Here's hoping.
  const pokemonTypeSelector = [
    '.bg-type-normal-light',
    '.bg-type-fire-light',
    '.bg-type-water-light',
    '.bg-type-electric-light',
    '.bg-type-grass-light',
    '.bg-type-ice-light',
    '.bg-type-fighting-light',
    '.bg-type-poison-light',
    '.bg-type-ground-light',
    '.bg-type-flying-light',
    '.bg-type-psychic-light',
    '.bg-type-bug-light',
    '.bg-type-rock-light',
    '.bg-type-ghost-light',
    '.bg-type-dragon-light',
    '.bg-type-dark-light',
    '.bg-type-steel-light',
    '.bg-type-fairy-light',
  ].join(', ')

  const socialAttributes = getPokemonSocialAttributes(sheet)
  const attributes = getPokemonAttributes(sheet)
  const skills = getPokemonSkills(sheet)
  const resources = getPokemonResources(sheet)

  const allAttributes = { ...socialAttributes, ...attributes, ...skills, ...resources }

  const formattedMoves: PokemonMove[] = []
  const moves = Array.from(container.querySelectorAll(pokemonTypeSelector))
  moves.forEach((moveContainer) => {
    const nativeRoll = moveContainer.querySelector('button[aria-label^="Roll Accuracy for "]')
    const headerName = moveContainer.parentElement?.firstElementChild?.querySelector('p')
    const name = nativeRoll?.getAttribute('aria-label')?.slice('Roll Accuracy for '.length).trim()
      || headerName?.textContent?.trim()
    const fields = new Map<string, string>()
    for (const paragraph of moveContainer.querySelectorAll('p')) {
      const match = /^(Type|Accuracy|Damage|Effects):\s*([\s\S]*)$/.exec((paragraph.textContent ?? '').trim())
      if (!match) continue
      const [, field, value] = match
      if (field !== undefined && value !== undefined) fields.set(field, value.trim())
    }

    const type = fields.get('Type')
    const typeKey = type?.toLowerCase()
    const damageText = fields.get('Damage')
    if (!name || !type || !typeKey || !isPokemonType(typeKey) || damageText === undefined) return

    const pokemonTypes = damageText ? getPokemonTypes(sheet) : []
    if (damageText && !pokemonTypes.length) return
    const accuracy = calculateMoveAccuracyDie(fields.get('Accuracy') ?? '', allAttributes)
    const damage = calculateMoveDamageDie(damageText, pokemonTypes.includes(typeKey), allAttributes)
    if (accuracy === undefined || damage === undefined) return

    formattedMoves.push({ name, type, accuracy, damage, effects: fields.get('Effects') ?? '' })
  })

  return formattedMoves
}

// Utility to get a specific container based on some text it may contain
// Should work for attributes, social and skills
function getParentElementFromChildLabel(sheet: Element, textToFind: string) {
  const allParagraphs = Array.from(sheet.querySelectorAll('p'))
  const attributeParagraph = allParagraphs.find((node) => node.textContent?.trim() === textToFind)
  const attributeListContainer = attributeParagraph?.parentElement
  return attributeListContainer
}

function calculateMoveAccuracyDie(
  accuracy: string,
  attributes: Partial<Record<PokemonRollStat, number>>
): number | undefined {
  const [firstAttribute, secondAttribute, extraTerm] = accuracy.split('+')

  if (!firstAttribute || !secondAttribute || extraTerm !== undefined) {
    console.error('Expected two attributes in the accuracy formula', accuracy)
    return
  }

  const idealFirstAttribute = getIdealAttribute(firstAttribute, attributes)
  const idealSecondAttribute = getIdealAttribute(secondAttribute, attributes)

  if (idealFirstAttribute === undefined || idealSecondAttribute === undefined) {
    console.error('Could not read the attributes for accuracy', accuracy)
    return
  }

  return idealFirstAttribute + idealSecondAttribute
}

function getIdealAttribute(attribute: string, attributes: Partial<Record<PokemonRollStat, number>>): number | undefined {
  const values: number[] = []
  for (const option of attribute.split('/')) {
    let key = option.trim().toLowerCase()
    if (key === 'allure') key = 'charm'
    if (!isPokemonRollStat(key)) return undefined
    const value = attributes[key]
    if (value === undefined) return undefined
    values.push(value)
  }
  return Math.max(...values)
}

function calculateMoveDamageDie(
  damage: string,
  hasStabBonus: boolean,
  attributes: Partial<Record<PokemonRollStat, number>>
): number | undefined {
  // Support moves have an empty damage field.
  if (!damage.trim()) return 0

  const [firstAttribute, damagePower, extraTerm] = damage.split('+')

  if (!firstAttribute || !damagePower || extraTerm !== undefined) {
    console.error('Expected an attribute and a power in the damage formula', damage)
    return
  }

  const idealFirstAttribute = getIdealAttribute(firstAttribute, attributes)
  if (idealFirstAttribute === undefined) {
    console.error('Could not read the damage attribute', firstAttribute)
    return
  }

  // Damage power is a flat number.
  if (!/^\d+$/.test(damagePower.trim())) {
    console.error('Damage power must be a whole number', damagePower)
    return
  }

  const baseDamage = idealFirstAttribute + Number(damagePower)
  if (hasStabBonus) return baseDamage + 1

  return baseDamage
}

function getPokemonTypes(sheet: Element): PokemonType[] {
  const typeContainer = getParentElementFromChildLabel(sheet, 'Type:')

  if (!typeContainer) {
    console.error('No Pokémon type container found')
    return []
  }

  return Array.from(typeContainer.querySelectorAll('img[alt]'))
    .map((img) => img.getAttribute('alt')?.toLowerCase())
    .filter((type): type is PokemonType => !!type && isPokemonType(type))
}

function getNameLabel(sheet: Element) {
  return Array.from(sheet.querySelectorAll('p')).find((label) => /^Name:\s*\S/i.test((label.textContent ?? '').trim()))
}

function getRollerName(sheet: Element) {
  return getNameLabel(sheet)
    ?.textContent?.trim()
    .replace(/^Name:\s*/i, '')
}

function createRollButton(label: string) {
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = label
  button.className =
    'inline-flex items-center justify-center whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-square text-md bg-attributes-blue text-primary-foreground hover:bg-attributes-blue-dark px-3 py-2 rounded-3xl pokeroll-button'
  return button
}

const audienceStorageKey = 'pokeroll.gmOnly'
let isRollForGm = sessionStorage.getItem(audienceStorageKey) === 'true'

function renderAudienceToggle(button: HTMLButtonElement) {
  button.textContent = isRollForGm ? 'Rolls: GM only' : 'Rolls: Public'
  button.classList.toggle('bg-pokerole-green', !isRollForGm)
  button.classList.toggle('bg-pokerole-yellow', isRollForGm)
  button.setAttribute('aria-pressed', String(isRollForGm))
}

function createAudienceToggle() {
  const button = createRollButton('')
  button.classList.remove('bg-attributes-blue', 'hover:bg-attributes-blue-dark', 'text-primary-foreground')
  button.classList.add('pokeroll-audience', 'text-pokerole-black')
  button.setAttribute('aria-label', 'Send rolls to GM only')
  renderAudienceToggle(button)
  button.addEventListener('click', () => {
    isRollForGm = !isRollForGm
    sessionStorage.setItem(audienceStorageKey, String(isRollForGm))
    document.querySelectorAll<HTMLButtonElement>('.pokeroll-audience').forEach(renderAudienceToggle)
  })
  return button
}

function generateMoveRollButton(sheet: Element, card: Element) {
  const button = createRollButton('Display in VTT')
  button.addEventListener('click', () => {
    const [move] = getPokemonMoveset(sheet, card)
    const pokemonName = getRollerName(sheet)
    if (!move || !pokemonName) {
      console.warn('Could not read the move or the stats required for its roll.', card)
      return
    }

    chrome.runtime.sendMessage({
      type: 'POKEROLEDEX-MOVE',
      isRollForGm,
      payload: {
        pokemonName,
        name: move.name,
        accuracy: move.accuracy,
        damage: move.damage,
        effects: move.effects || 'None',
      },
    })
  })
  return button
}

function addInterfaceButtons(sheet: Element): void {
  // This is just the classes on the moves divs inside Pokeroll - this could break quite easily if this were to change...
  const movesDivs = sheet.querySelectorAll('div.flex.flex-col.flex-grow.rounded-3xl.overflow-hidden.justify-center')

  movesDivs.forEach((move) => {
    if (move.querySelector('.pokeroll-move-controls')) return
    // Replace controls left in an open sheet by the previous extension version.
    move.querySelectorAll('button.pokeroll-button').forEach((button) => button.remove())
    const controls = document.createElement('div')
    controls.className = 'pokeroll-move-controls flex gap-2 justify-center items-center py-2'
    controls.appendChild(generateMoveRollButton(sheet, move))
    move.appendChild(controls)
  })
}

function isPokemonRollStat(value: string): value is PokemonRollStat {
  const pokemonRollStats: PokemonRollStat[] = [
    'strength',
    'dexterity',
    'vitality',
    'special',
    'insight',
    'tough',
    'clever',
    'cute',
    'beauty',
    'cool',
    'brawl',
    'channel',
    'clash',
    'evasion',
    'alert',
    'athletic',
    'nature',
    'stealth',
    'charm',
    'etiquette',
    'intimidate',
    'perform',
    'will',
  ]

  return pokemonRollStats.includes(value as PokemonRollStat)
}

function isPokemonType(value: string): value is PokemonType {
  const pokemonTypes = new Set<string>([
    'normal',
    'fire',
    'water',
    'electric',
    'grass',
    'ice',
    'fighting',
    'poison',
    'ground',
    'flying',
    'psychic',
    'bug',
    'rock',
    'ghost',
    'dragon',
    'dark',
    'steel',
    'fairy',
  ])

  return pokemonTypes.has(value)
}

// Vector adaptations of the Pokémon HOME category symbols in Bulbagarden Archives:
// https://bulbapedia.bulbagarden.net/wiki/File:Physical_icon_HOME.png
// https://bulbapedia.bulbagarden.net/wiki/File:Special_icon_HOME.png
const clashIconPaths = {
  physical:
    'M33 9 52 1 44 12 65 8 48 20 62 24 46 28 51 38 36 34 30 50 24 37 10 46 18 32 1 32 14 23 2 14 20 16 15 5 29 11 31 1Z',
  special: [
    'M33 5a28 19 0 1 1 0 38 28 19 0 1 1 0-38Z',
    'M33 9a24 15 0 1 1 0 30 24 15 0 1 1 0-30Z',
    'M33 12a18 12 0 1 1 0 24 18 12 0 1 1 0-24Z',
    'M33 16a14 8 0 1 1 0 16 14 8 0 1 1 0-16Z',
    'M33 19a8 5 0 1 1 0 10 8 5 0 1 1 0-10Z',
  ].join(' '),
}

function createClashIcon(category: keyof typeof clashIconPaths) {
  const ns = 'http://www.w3.org/2000/svg'
  const icon = document.createElementNS(ns, 'svg')
  icon.setAttribute('viewBox', '0 0 66 52')
  icon.setAttribute('width', '22')
  icon.setAttribute('height', '18')
  icon.setAttribute('aria-hidden', 'true')
  icon.setAttribute('focusable', 'false')
  const symbol = document.createElementNS(ns, 'path')
  symbol.setAttribute('d', clashIconPaths[category])
  symbol.setAttribute('fill', 'currentColor')
  symbol.setAttribute('fill-rule', 'evenodd')
  icon.appendChild(symbol)
  return icon
}

const maneuvers = [
  { name: 'Physical Clash', icon: 'physical', attribute: 'strength', skill: 'clash' },
  { name: 'Special Clash', icon: 'special', attribute: 'special', skill: 'clash' },
  { name: 'Evade', icon: null, attribute: 'dexterity', skill: 'evasion' },
] as const

function addManeuverButtons(sheet: Element, initiativeRow: Element) {
  if (initiativeRow.querySelector(':scope > .pokeroll-audience')) return
  sheet.querySelector('.pokeroll-maneuvers')?.remove()

  initiativeRow.appendChild(createAudienceToggle())
  for (const { name, icon, attribute, skill } of maneuvers) {
    const button = createRollButton(name)
    if (skill === 'evasion') button.classList.add('pokeroll-evade')
    if (icon) {
      button.classList.add('gap-2')
      button.prepend(createClashIcon(icon))
    }
    button.addEventListener('click', () => {
      const attributes = getPokemonAttributes(sheet)
      const skills = getPokemonSkills(sheet)
      const pokemonName = getRollerName(sheet)
      const attributeDice = attributes?.[attribute]
      const skillDice = skills?.[skill]
      if (!pokemonName || attributeDice === undefined || skillDice === undefined) {
        console.warn('Could not read the name or stats for', name)
        return
      }

      chrome.runtime.sendMessage({
        type: 'POKEROLEDEX-MOVE',
        isRollForGm,
        payload: { kind: 'maneuver', pokemonName, name, pool: attributeDice + skillDice },
      })
    })
    initiativeRow.appendChild(button)
  }
}

function addPlatformRollToggle(row: Element) {
  const existingToggle = row.querySelector(':scope > .pokeroll-platform-toggle')
  if (existingToggle) {
    setPlatformRollVisibility(row, existingToggle.getAttribute('aria-expanded') === 'true')
    return
  }

  const toggle = document.createElement('button')
  toggle.type = 'button'
  toggle.className = 'pokeroll-platform-toggle col-span-full text-white font-square underline'
  toggle.textContent = 'Show platform rolls'
  toggle.setAttribute('aria-expanded', 'false')
  row.prepend(toggle)
  setPlatformRollVisibility(row, false)

  toggle.addEventListener('click', () => {
    const show = toggle.getAttribute('aria-expanded') === 'false'
    toggle.setAttribute('aria-expanded', String(show))
    toggle.textContent = show ? 'Hide platform rolls' : 'Show platform rolls'
    setPlatformRollVisibility(row, show)
  })
}

function setPlatformRollVisibility(row: Element, show: boolean) {
  for (const button of row.querySelectorAll<HTMLButtonElement>(':scope > button[aria-label^="Roll "]')) {
    if (show) {
      button.style.removeProperty('display')
    } else {
      button.style.display = 'none'
    }
  }
}

function refreshPokemonSheets() {
  for (const initiative of document.querySelectorAll('div > button[aria-label="Roll Initiative"]')) {
    const row = initiative.parentElement
    if (!row) continue

    const rowClasses = 'bg-pokerole-black rounded-3xl min-w-0 p-2 col-span-full grid grid-cols-12 gap-2 items-center'
    if (row.className !== rowClasses) row.className = rowClasses
    row.setAttribute('data-pokeroll-panel', '')

    // A standalone sheet may have no scroll viewport. Use its nearest sheet container.
    let sheet = row.closest('[data-radix-scroll-area-viewport]') ?? row.parentElement
    while (sheet && !getParentElementFromChildLabel(sheet, 'Skills')) {
      if (sheet.matches('[data-radix-scroll-area-viewport]')) break
      sheet = sheet.parentElement
    }
    if (sheet && getParentElementFromChildLabel(sheet, 'Skills')) addManeuverButtons(sheet, row)

    addPlatformRollToggle(row)
  }

  for (const sheet of document.querySelectorAll('[data-radix-scroll-area-viewport]')) {
    const header = getNameLabel(sheet)?.parentElement?.parentElement
    if (!header || header.closest('[data-radix-scroll-area-viewport]') !== sheet) continue
    if (!getParentElementFromChildLabel(sheet, 'Skills')) continue
    addInterfaceButtons(sheet)
  }
}

// Size roll buttons to the available panel width, including sheets open in a narrow dialog.
const rollPanelStyle = document.createElement('style')
rollPanelStyle.textContent = `
  [data-pokeroll-panel].grid {
    display: grid;
    container: pokeroll-panel / inline-size;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  [data-pokeroll-panel] > button {
    grid-column: 1 / -1;
    min-width: 0;
    min-height: 44px;
    height: auto;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  @container pokeroll-panel (min-width: 20.5rem) {
    [data-pokeroll-panel] > button[aria-label^="Roll "],
    [data-pokeroll-panel] > .pokeroll-button:not(.pokeroll-audience):not(.pokeroll-evade) {
      grid-column: span 2;
    }
  }
  @container pokeroll-panel (min-width: 42rem) {
    [data-pokeroll-panel] > button[aria-label^="Roll "] {
      grid-column: span 1;
    }
  }
  [data-pokeroll-panel] > .pokeroll-audience {
    justify-self: stretch;
    min-height: 48px;
    font-weight: 600;
    margin-block: 0.25rem 0.5rem;
  }
`
document.head.appendChild(rollPanelStyle)

refreshPokemonSheets()
new MutationObserver((changes) => {
  for (const change of changes) {
    if (change.type === 'childList' ||
        (change.target instanceof Element && change.target.querySelector(':scope > button[aria-label="Roll Initiative"]'))) {
      refreshPokemonSheets()
      return
    }
  }
}).observe(document.body, { childList: true, attributes: true, attributeFilter: ['class'], subtree: true })
