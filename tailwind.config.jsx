import type { Config } from "tailwindcss";

export default {
  darkMode"class"],
  content"./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix",
  theme{
    container{
      center,
      padding2rem",
      screens{
        "2xl"1400px",
      },
    },
    extend{
      fontFamily{
        nunito"Nunito", "system-ui", "sans-serif"],
      },
      colors{
        borderhsl(var(--border))",
        inputhsl(var(--input))",
        ringhsl(var(--ring))",
        backgroundhsl(var(--background))",
        foregroundhsl(var(--foreground))",
        primary{
          DEFAULThsl(var(--primary))",
          foregroundhsl(var(--primary-foreground))",
        },
        secondary{
          DEFAULThsl(var(--secondary))",
          foregroundhsl(var(--secondary-foreground))",
        },
        destructive{
          DEFAULThsl(var(--destructive))",
          foregroundhsl(var(--destructive-foreground))",
        },
        muted{
          DEFAULThsl(var(--muted))",
          foregroundhsl(var(--muted-foreground))",
        },
        accent{
          DEFAULThsl(var(--accent))",
          foregroundhsl(var(--accent-foreground))",
        },
        popover{
          DEFAULThsl(var(--popover))",
          foregroundhsl(var(--popover-foreground))",
        },
        card{
          DEFAULThsl(var(--card))",
          foregroundhsl(var(--card-foreground))",
        },
        premium{
          DEFAULThsl(var(--premium))",
          foregroundhsl(var(--premium-foreground))",
        },
        golden{
          DEFAULThsl(var(--golden))",
          foregroundhsl(var(--golden-foreground))",
        },
        sidebar{
          DEFAULThsl(var(--sidebar-background))",
          foregroundhsl(var(--sidebar-foreground))",
          primaryhsl(var(--sidebar-primary))",
          "primary-foreground"hsl(var(--sidebar-primary-foreground))",
          accenthsl(var(--sidebar-accent))",
          "accent-foreground"hsl(var(--sidebar-accent-foreground))",
          borderhsl(var(--sidebar-border))",
          ringhsl(var(--sidebar-ring))",
        },
      },
      borderRadius{
        lgvar(--radius)",
        mdcalc(var(--radius) - 2px)",
        smcalc(var(--radius) - 4px)",
        xlcalc(var(--radius) + 4px)",
        "2xl"calc(var(--radius) + 8px)",
      },
      keyframes{
        "accordion-down"{
          from{ height0" },
          to{ heightvar(--radix-accordion-content-height)" },
        },
        "accordion-up"{
          from{ heightvar(--radix-accordion-content-height)" },
          to{ height0" },
        },
        "slide-in-right"{
          from{ transformtranslateX(100%)", opacity0" },
          to{ transformtranslateX(0)", opacity1" },
        },
        "slide-in-up"{
          from{ transformtranslateY(20px)", opacity0" },
          to{ transformtranslateY(0)", opacity1" },
        },
        "scale-in"{
          from{ transformscale(0.9)", opacity0" },
          to{ transformscale(1)", opacity1" },
        },
        shimmer{
          from{ backgroundPosition200% 0" },
          to{ backgroundPosition-200% 0" },
        },
      },
      animation{
        "accordion-down"accordion-down 0.2s ease-out",
        "accordion-up"accordion-up 0.2s ease-out",
        "slide-in-right"slide-in-right 0.3s ease-out",
        "slide-in-up"slide-in-up 0.4s ease-out",
        "scale-in"scale-in 0.2s ease-out",
        shimmershimmer 2s linear infinite",
      },
      boxShadow{
        "button-primary"0 4px 0 hsl(40, 100%, 35%)",
        "button-secondary"0 4px 0 hsl(199, 89%, 35%)",
        "button-outline"0 4px 0 hsl(220, 13%, 80%)",
        "card-elevated"0 4px 0 hsl(220, 13%, 85%)",
        "lesson-bubble"0 6px 0 hsl(220, 13%, 80%)",
      },
    },
  },
  pluginsrequire("tailwindcss-animate")],
} satisfies Config;
