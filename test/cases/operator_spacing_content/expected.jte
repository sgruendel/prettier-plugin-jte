@param Content content = flag ? @`a+b` : @`c=d`

@if(show(@`x+y`, a + b) && enabled)
  ${foo(@`x`, a + b)}
  ${"@`a+b`" + foo(@`💡 @`i+j``) + n}
  <div title="@template.foo(c = @`a+b`, x = n + 1)"></div>
@endif
@template.row(body = @`<span>${a + b}</span>`, active = x != null)
<p>${/* it's */foo(@`x`, a + b)}</p>
${
  // it's a comment
  foo(@`x`, a + b)
}
