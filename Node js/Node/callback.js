function add(a, b, callback) {
    callback(a + b);
}

function square(ans) {
    console.log(ans * ans);
}

add(5, 4, square);
