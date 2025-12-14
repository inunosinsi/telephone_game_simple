radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
    basic.pause(2000)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    radio.setGroup(3)
    radio.sendNumber(1)
    radio.setGroup(1)
})
input.onButtonPressed(Button.B, function () {
    radio.setGroup(2)
    radio.sendNumber(1)
    radio.setGroup(1)
})
radio.setGroup(1)
