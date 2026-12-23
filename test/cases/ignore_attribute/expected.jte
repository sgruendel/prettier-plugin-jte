<!-- prettier-ignore-attribute -->
<div title="${ a+b }" @if(a!=null) hidden @endif>${x + y}</div>
<!-- prettier-ignore-attribute title data-id -->
<div title="${a+b}" data-id="${x+1}" class="${x + y}">${x + y}</div>
<div title="${a + b}"></div>
<svg>
  <!-- prettier-ignore-attribute xlink:href -->
  <use xlink:href="${a+b}" class="${x + y}" />
</svg>
