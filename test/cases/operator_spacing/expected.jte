@param int limit = base + 1

@if(page.getDescription() != null)
  <p>${page.getDescription() + "!"}</p>
@elseif(count >= 0 && count < limit || !visible)
  $unsafe{count == 0 ? "none" : render(count - 1)}
@endif
@for(int i = 0; i < limit; i++)
  <span data-last="${i + 1 == limit}">${items[i]}</span>
@endfor
@for(var item : items)
  @template.row(active = item != null, value = map(item, x -> x * -2))
@endfor
@template.range(x < min, x > max)
