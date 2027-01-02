"""Manim Community scene: Mondai's greys plotted by their real colour values (OKLab a and b).
Every dot sits where its hex puts it; nothing is nudged. Values: token hexes listed in
tools/concept-animator/schema.js on branch claude/cs3-concept-animator."""
import os
import numpy as np
from manim import *

FONTS = os.environ["SATOSHI_DIR"]
config.pixel_width, config.pixel_height, config.frame_rate = 1440, 1080, int(os.environ.get("FPS", 60))
config.frame_height, config.frame_width = 8, 8 * 1440 / 1080
config.background_color = "#000000"

NEUTRALS = ["#eefae8", "#d9dfd1", "#c9cfc6", "#a4aea3", "#90968e", "#767c74", "#5c675d", "#434942", "#333633",
            "#292d28", "#222321", "#1a1c1a", "#181a18", "#131513", "#101110", "#0b0c0a", "#0a0b0a", "#080908"]
BASES = {"Green": "#39f145", "Magenta": "#d643fa", "Teal": "#00c3b2", "Orange": "#e7480d"}
INK, MUTED, LINE = "#f2f2f2", "#919191", "#565656"   # true greys, so nothing around the swatches is tinted
CENTRE = np.array([0.35, 1.05, 0])   # the caption takes the bottom of the frame
UNIT = 2.45 / 0.27                    # scene units per unit of chroma before zooming
ZOOM = 10.5


def oklab_ab(h):
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    lms = np.cbrt(np.array([[.4122214708, .5363325363, .0514459929], [.2119034982, .6806995451, .1073969566],
                            [.0883024619, .2817188376, .6299787005]]) @ c)
    return np.array([[1.9779984951, -2.4285922050, .4505937099], [.0259040371, .7827717662, -.8086757660]]) @ lms


soft = bezier([0, 0, 1, 1])
glide = rate_functions.ease_in_out_cubic
settle = rate_functions.ease_out_quint


class Lean(Scene):
    def construct(self):
        with register_font(f"{FONTS}/satoshi-500.ttf"):
            self.build()

    def label(self, s, colour=MUTED):
        t = Text(s, font="Satoshi", weight=MEDIUM, font_size=100, color=colour).scale_to_fit_height(
            0.42 * Text(s, font="Satoshi", font_size=100).height / Text("H", font="Satoshi", font_size=100).height * 0.72)
        back = Rectangle(width=t.width + 0.16, height=t.height + 0.1, fill_color="#000000", fill_opacity=1, stroke_width=0).move_to(t)
        return VGroup(back.set_z_index(-1), t.set_z_index(1))

    def build(self):
        self.marks = []; mark = lambda n: self.marks.append((n, round(self.time, 3)))
        zoom = ValueTracker(0)                       # 0 far out, 1 up close
        k = lambda: UNIT * ZOOM ** zoom.get_value()
        at = lambda ab: CENTRE + k() * np.array([ab[0], ab[1], 0])

        # The strip: one bar for each grey, light to dark.
        w, gap = 0.46, 0.09
        x0 = -(len(NEUTRALS) * (w + gap) - gap) / 2 + w / 2
        bars = VGroup(*[RoundedRectangle(corner_radius=0.1, width=w, height=3.6, fill_color=h, fill_opacity=1,
                                         stroke_color=LINE, stroke_width=2).move_to([x0 + i * (w + gap), 1.05, 0])
                        for i, h in enumerate(NEUTRALS)])

        # The plane: rings at fixed amounts of colour, redrawn as the view moves in.
        def rings():
            g = VGroup().set_z_index(-2)
            for c in (.005, .01, .02, .03, .09, .18, .27):
                r = c * k()
                if 0.32 < r < 9:
                    fade = min(1, (r - 0.32) / 0.5) * (1 if r < 4 else max(0, (9 - r) / 5))
                    g.add(Circle(radius=r, stroke_color=LINE, stroke_width=2, stroke_opacity=fade).move_to(CENTRE))
            return g.set_z_index(-2, family=True)
        plane = rings()
        cross = VGroup(Line(LEFT * .13, RIGHT * .13), Line(DOWN * .13, UP * .13)).set_stroke(INK, 3).move_to(CENTRE).set_z_index(2, family=True)

        bases, base_labels = VGroup(), VGroup()
        place = {"Green": UP, "Magenta": DOWN, "Teal": DOWN, "Orange": UP}
        for n, h in BASES.items():
            ab = oklab_ab(h)
            d = Circle(radius=0.24, fill_color=h, fill_opacity=1, stroke_width=0).move_to(at(ab))
            t = self.label(n).next_to(d, place[n], buff=0.16)
            off = t.get_center() - d.get_center()
            d.add_updater(lambda m, ab=ab: m.move_to(at(ab)))
            t.add_updater(lambda m, ab=ab, off=off: m.move_to(at(ab) + off))
            d.set_z_index(1); bases.add(d); base_labels.add(t)

        bars.set_z_index(1, family=True)
        size = lambda: 0.075 + 0.095 * zoom.get_value()   # small from afar, so the lean still shows in the wide view
        ORDER = list(range(len(NEUTRALS)))
        dots = VGroup(*[Circle(radius=size(), fill_color=h, fill_opacity=1, stroke_color=MUTED, stroke_width=2)
                        .move_to(at(oklab_ab(h))) for h in NEUTRALS])

        # 0.0 the strip, held
        self.add(bars)
        self.wait(1.8)

        mark('dots')
        # 1.7 the bars become dots and go to where their values put them
        self.play(FadeIn(plane, run_time=1.0), FadeIn(cross, run_time=1.0),
                  LaggedStart(*[Transform(bars[i], dots[i], rate_func=glide, run_time=1.5) for i in ORDER], lag_ratio=0.04))
        self.play(LaggedStart(*[AnimationGroup(FadeIn(d, scale=0.6), FadeIn(t)) for d, t in zip(bases, base_labels)],
                              lag_ratio=0.18, run_time=1.2, rate_func=settle))
        plane.add_updater(lambda m: m.become(rings()))
        for i in ORDER:
            bars[i].add_updater(lambda m, ab=oklab_ab(NEUTRALS[i]): m.set(width=2 * size()).move_to(at(ab)))
        self.wait(1.0)

        mark('in')
        # in close: the pile opens and every grey is on one side of the middle
        none = self.label("No colour").next_to(CENTRE, DR, buff=0.2)
        self.play(zoom.animate(rate_func=glide, run_time=2.6).set_value(1))
        self.bring_to_front(cross)
        self.play(FadeIn(none), run_time=0.5)
        self.wait(0.9)

        mark('ray')
        # the line runs from no colour toward Mondai's green and past the edge
        g = oklab_ab(BASES["Green"])
        grow = ValueTracker(0)
        def ray():
            full = at(g) - CENTRE
            n = np.linalg.norm(full)
            length = min(n - 0.24, 9) * grow.get_value()
            return Line(CENTRE, CENTRE + full / n * max(length, 0.001), stroke_color=BASES["Green"], stroke_width=5)
        line = ray(); line.set_z_index(0); line.add_updater(lambda m: m.become(ray()))
        self.add(line); self.bring_to_front(bars, cross)
        self.play(grow.animate(rate_func=rate_functions.ease_in_out_sine, run_time=1.4).set_value(1))
        self.wait(0.7)

        mark('out')
        # back out along it
        self.play(FadeOut(none, run_time=0.3), 
                  zoom.animate(rate_func=glide, run_time=2.4).set_value(0))
        gd = bases[0]
        halo = Circle(radius=0.24, stroke_color=BASES["Green"], stroke_width=5).move_to(gd)
        gl = base_labels[0]
        self.play(halo.animate(rate_func=settle).scale(1.9).set_stroke(opacity=0), gl[1].animate.set_color(INK), run_time=0.9)
        self.wait(1.6)

        mark('home')
        # home: the dots go back to being the strip, so the loop closes
        for m in (*bars, plane, line, *bases, *base_labels):
            m.clear_updaters()
        self.play(FadeOut(VGroup(plane, line, bases, base_labels, cross), run_time=0.7),
                  LaggedStart(*[Transform(bars[i], RoundedRectangle(corner_radius=0.1, width=w, height=3.6, fill_color=NEUTRALS[i],
                              fill_opacity=1, stroke_color=LINE, stroke_width=2).move_to([x0 + i * (w + gap), 1.05, 0]),
                              rate_func=glide, run_time=1.3) for i in ORDER], lag_ratio=0.03))
        self.wait(0.4)
        print('MARKS', self.marks, self.time)
