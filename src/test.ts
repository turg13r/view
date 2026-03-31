const {createApp, ref} = Vue


const main = createApp({
  setup() {
    const name = ref("sooon")
    const html_test1 = ref('<span style="color: red">WHATTTUPPP</span>')
    const html_button1 = ref('<input type="button" value="click me!"></input>')
    return {name,
            test : 5,
            html_test1,
            html_button1,
    }
  }
})

main.mount("#app2");



