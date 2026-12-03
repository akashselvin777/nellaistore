export default function decorate(block) {
  const rows = [...block.children];

  // Row 0 is the config row: | class-name | call-to-action |
  const firstRow = rows[0];
  const firstCells = [...firstRow.children];

  if (firstCells.length === 2
      && firstCells[0].textContent.trim().toLowerCase() === 'class-name') {
    const variant = firstCells[1].textContent.trim();
    if (variant) {
      variant.split(/[\s,]+/).forEach((cls) => block.classList.add(cls));
    }
    firstRow.remove();
    rows.shift();
  }

  // Remaining rows hold the content
  rows.forEach((row) => {
    row.classList.add('card-row');

    [...row.children].forEach((cell, i) => {
      cell.classList.add('card-cell');
      cell.classList.add(i === 0 ? 'card-content' : 'card-aside');
    });
  });

  // Turn the last link into a button
  const link = block.querySelector('a');
  if (link) {
    link.classList.add('card-button');
    link.textContent = link.textContent.replace(/\[arrow:\]/g, '').trim();

    if (block.classList.contains('call-to-action')) {
      const arrow = document.createElement('span');
      arrow.className = 'card-button-arrow';
      arrow.textContent = '→';
      link.append(arrow);
    }

    // unwrap the <p> around it so it sits as a block-level button
    const parent = link.parentElement;
    if (parent.tagName === 'P' && parent.children.length === 1) {
      parent.replaceWith(link);
    }
  }
}