!{
  interface Lookup { List<String> keys(Map<String, Integer> m); }
  class A {
      A(Map<String, Integer> m) {}
      public List<String> keys(Map<String, Integer> m) { return null; }
      public int[] counts(Map<String, Integer> m) { return null; }
  }
  if (p) ok(); else f(a < b, c > d);
  BiFunction<Integer, Map<String, Integer>, Integer> f = (Integer i, Map<String, Integer> m) -> m.size() + i;
  record Row(Map<String, Integer> cells) {}
  try (Res<String, Integer> r = open()) { use(r); }
  assert -x > 0 : "bad";
  assert +x > 0 ? ok : other : "message";
}

@if(o instanceof Entry(int id, Map<String, Integer> m) && id > 0)
  ${foo(item.count < limit, c > d)}
  ${foo(UpperBound < limit, c > d)}
@endif
@if(o instanceof Outer(Inner(int a, Map<String, Integer> m)))
  ${f(a[i] < b, c > d)}
  ${a(x).f(x < y, z > w)}
@endif
