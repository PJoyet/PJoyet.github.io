for (const type of ["copy", "cut", "dragstart"]) {
    document.addEventListener(type, event => event.preventDefault());
}
