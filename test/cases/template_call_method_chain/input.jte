@template.tabs(
  tabs = List.of(
    Tab.of("Outline")
          .withTabAttrs(Map.of("data-view", "outline"))
          .withPanel(@`
              @template.panel(page = page)
              <p>Text</p>
          `)
      .withPanelAttrs(Map.of("class", "mt-6")),
    Tab.of(@`Other <span class="badge">2</span>`)
      .withPanel(@`@template.emptyPanel()`),
    Tab.of("Third").withPanel(emptyPanel)
  ),
  item = Item.of("A")
      .withA(Map.of("a", "b"))
      .withB(".not(a, chain)\n  .split()")
)
