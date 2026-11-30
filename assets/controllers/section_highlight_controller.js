import { Controller } from '@hotwired/stimulus'

export default class extends Controller {
    static targets = ['item']

    connect() {
        this.frame = null

        this.element.addEventListener('scroll', this.schedule, {
            passive: true,
        })

        this.element.addEventListener('mouseover', this.schedule)
        this.element.addEventListener('mouseout', this.schedule)

        window.addEventListener('resize', this.schedule)

        this.update()
    }

    disconnect() {
        this.element.removeEventListener('scroll', this.schedule)
        this.element.removeEventListener('mouseover', this.schedule)
        this.element.removeEventListener('mouseout', this.schedule)

        window.removeEventListener('resize', this.schedule)

        if (this.frame !== null) {
            cancelAnimationFrame(this.frame)
            this.frame = null
        }
    }

    schedule = () => {
        if (this.frame !== null) {
            return
        }

        this.frame = requestAnimationFrame(() => {
            this.frame = null
            this.update()
        })
    }

    update = () => {
        const viewportTop = this.element.getBoundingClientRect().top
            + this.element.clientTop

        const viewportHeight = this.element.clientHeight

        const zoneTop = viewportTop + viewportHeight * 0.4
        const zoneBottom = viewportTop + viewportHeight * 0.7

        const canHover = window.matchMedia('(hover: hover)').matches

        this.itemTargets.forEach(element => {
            const { top, bottom } = element.getBoundingClientRect()

            const isInZone = bottom > zoneTop && top < zoneBottom
            const isHovered = canHover && element.matches(':hover')

            element.classList.toggle('active', isInZone || isHovered)
        })
    }
}
