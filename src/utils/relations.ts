const presets = [
  'friend', 'best friend', 'family', 'partner', 'spouse', 'parent', 'sibling', 'child',
  'grandparent', 'grandchild', 'cousin', 'aunt', 'uncle', 'niece', 'nephew',
  'colleague', 'classmate', 'mentor', 'neighbor', 'other',
];

export function relationOptions(saved: string[]) {
  return [...new Set([...presets, ...saved])];
}

export function relationLabel(value: string) {
  return presets.includes(value) ? value[0].toUpperCase() + value.slice(1) : value;
}
