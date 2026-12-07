!{
        var item = Item.of("A")
            .withA(Map.of("a", "b"))
            .withB(y);
        final List<Item> items = List.of(
            Item.of("B")
                .withA(x),
            Item.of("C").withB(y)
        );
}

!{
    var single = Item.of("A")
        .withA(x)
        .withB(y);
}

<p>
${
    Item.of("A")
        .withA(x)
        .render()
}
</p>
