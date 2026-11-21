export function TopologyDiagram() {
  return (
    <svg
      className="relative z-[1] block h-[265px] w-full overflow-visible max-sm:h-[218px]"
      viewBox="0 0 520 270"
      role="img"
      aria-labelledby="system-map-title system-map-desc"
    >
      <title id="system-map-title">Модульная архитектура системы</title>
      <desc id="system-map-desc">
        Клиентские приложения передают запросы в API и сервисное ядро, которое
        взаимодействует с данными, фоновыми задачами и мониторингом.
      </desc>

      <defs>
        <linearGradient id="flow-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#668aa4" stopOpacity=".45" />
          <stop offset=".5" stopColor="#b7d0df" />
          <stop offset="1" stopColor="#668aa4" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id="core-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a465b" stopOpacity=".92" />
          <stop offset="1" stopColor="#172c3c" stopOpacity=".9" />
        </linearGradient>
        <filter id="core-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* drafting grid and measurement marks */}
      <g stroke="#91b2c8" strokeOpacity=".075" strokeWidth="1">
        <path d="M18 40H502M18 80H502M18 120H502M18 160H502M18 200H502M18 240H502" />
        <path d="M58 24V250M98 24V250M138 24V250M178 24V250M218 24V250M258 24V250M298 24V250M338 24V250M378 24V250M418 24V250M458 24V250" />
      </g>
      <g stroke="#8eafc4" strokeOpacity=".32" fill="none">
        <path d="M18 30h22M18 30v8M502 30h-22M502 30v8" />
        <path d="M18 244h22M18 244v-8M502 244h-22M502 244v-8" />
      </g>
      <g fill="#819caf" fontFamily="ui-monospace,monospace" fontSize="8" letterSpacing="1.3">
        <text x="20" y="18">REQUEST FLOW</text>
        <text x="408" y="18">REV. 02 / 26</text>
      </g>

      {/* left: clients and ingress */}
      <rect
        x="20"
        y="58"
        width="108"
        height="151"
        rx="7"
        fill="#102332"
        fillOpacity=".72"
        stroke="#7598b1"
        strokeOpacity=".42"
      />
      <text
        x="31"
        y="76"
        fill="#b5cbd9"
        fontFamily="ui-monospace,monospace"
        fontSize="8"
        letterSpacing="1.2"
      >
        01 / INPUT
      </text>
      <path d="M31 84h86" stroke="#7598b1" strokeOpacity=".25" />
      <g>
        <rect
          x="31"
          y="96"
          width="86"
          height="26"
          rx="4"
          fill="#29465b"
          fillOpacity=".62"
          stroke="#7f9fb5"
          strokeOpacity=".36"
        />
        <rect
          x="39"
          y="104"
          width="10"
          height="10"
          rx="2"
          fill="none"
          stroke="#abc5d6"
          strokeWidth="1"
        />
        <path d="M42 107h4M42 110h4" stroke="#abc5d6" strokeWidth=".8" />
        <text x="56" y="112" fill="#d0e0e9" fontFamily="ui-monospace,monospace" fontSize="8">
          WEB APP
        </text>
        <rect
          x="31"
          y="132"
          width="86"
          height="26"
          rx="4"
          fill="#203a4d"
          fillOpacity=".68"
          stroke="#7f9fb5"
          strokeOpacity=".3"
        />
        <rect
          x="39"
          y="140"
          width="10"
          height="10"
          rx="2"
          fill="none"
          stroke="#abc5d6"
          strokeWidth="1"
        />
        <path d="M41 145h6M44 142v6" stroke="#abc5d6" strokeWidth=".8" />
        <text x="56" y="148" fill="#b7cbd8" fontFamily="ui-monospace,monospace" fontSize="8">
          CLIENT
        </text>
        <rect
          x="31"
          y="168"
          width="86"
          height="26"
          rx="4"
          fill="#203a4d"
          fillOpacity=".5"
          stroke="#7f9fb5"
          strokeOpacity=".25"
        />
        <path
          d="M40 176h8v10h-8zM42 179h4M42 182h4"
          fill="none"
          stroke="#abc5d6"
          strokeWidth=".8"
        />
        <text x="56" y="184" fill="#a9c0cf" fontFamily="ui-monospace,monospace" fontSize="8">
          API CALL
        </text>
      </g>

      {/* center: application core */}
      <rect
        x="174"
        y="51"
        width="173"
        height="166"
        rx="9"
        fill="#9bbbd0"
        fillOpacity=".06"
        filter="url(#core-glow)"
      />
      <rect
        x="174"
        y="51"
        width="173"
        height="166"
        rx="7"
        fill="url(#core-fill)"
        stroke="#9bbbd0"
        strokeOpacity=".67"
      />
      <path
        d="M185 62h14M185 62v14M336 62h-14M336 62v14M185 206h14M185 206v-14M336 206h-14M336 206v-14"
        stroke="#bad1df"
        strokeOpacity=".72"
        fill="none"
      />
      <text
        x="190"
        y="76"
        fill="#b9cedb"
        fontFamily="ui-monospace,monospace"
        fontSize="8"
        letterSpacing="1.3"
      >
        02 / APPLICATION CORE
      </text>
      <path d="M190 84h141" stroke="#9bbbd0" strokeOpacity=".28" />
      <rect
        x="190"
        y="96"
        width="141"
        height="30"
        rx="4"
        fill="#36566d"
        fillOpacity=".7"
        stroke="#a9c6d8"
        strokeOpacity=".55"
      />
      <circle cx="204" cy="111" r="5" fill="none" stroke="#c5d9e5" strokeWidth="1" />
      <path d="M201 111h6M204 108v6" stroke="#c5d9e5" strokeWidth=".8" />
      <text
        x="217"
        y="114"
        fill="#e0ebf1"
        fontFamily="ui-monospace,monospace"
        fontSize="9"
        letterSpacing=".6"
      >
        API GATEWAY
      </text>
      <rect
        x="190"
        y="135"
        width="66"
        height="26"
        rx="4"
        fill="#203a4d"
        stroke="#8aa9be"
        strokeOpacity=".38"
      />
      <text x="199" y="151" fill="#c0d3df" fontFamily="ui-monospace,monospace" fontSize="8">
        SERVICES
      </text>
      <rect
        x="265"
        y="135"
        width="66"
        height="26"
        rx="4"
        fill="#203a4d"
        stroke="#8aa9be"
        strokeOpacity=".38"
      />
      <text x="276" y="151" fill="#c0d3df" fontFamily="ui-monospace,monospace" fontSize="8">
        WORKERS
      </text>
      <path
        d="M223 126v9M298 126v9M223 161v12h75v-12"
        stroke="#9bbbd0"
        strokeOpacity=".6"
        strokeWidth="1"
        fill="none"
      />
      <rect
        x="190"
        y="178"
        width="141"
        height="22"
        rx="3"
        fill="#101f2b"
        fillOpacity=".7"
        stroke="#7c9eb5"
        strokeOpacity=".26"
      />
      <text
        x="200"
        y="192"
        fill="#91aebe"
        fontFamily="ui-monospace,monospace"
        fontSize="8"
        letterSpacing="1"
      >
        CONTROL / LOGIC
      </text>

      {/* right: persistence and observability */}
      <rect
        x="393"
        y="58"
        width="107"
        height="151"
        rx="7"
        fill="#102332"
        fillOpacity=".72"
        stroke="#7598b1"
        strokeOpacity=".42"
      />
      <text
        x="404"
        y="76"
        fill="#b5cbd9"
        fontFamily="ui-monospace,monospace"
        fontSize="8"
        letterSpacing="1.2"
      >
        03 / PLATFORM
      </text>
      <path d="M404 84h85" stroke="#7598b1" strokeOpacity=".25" />
      <g>
        <rect
          x="404"
          y="96"
          width="85"
          height="26"
          rx="4"
          fill="#29465b"
          fillOpacity=".62"
          stroke="#7f9fb5"
          strokeOpacity=".36"
        />
        <ellipse cx="416" cy="103" rx="5" ry="2.5" fill="none" stroke="#c2d6e2" strokeWidth=".9" />
        <path
          d="M411 103v9c0 3 10 3 10 0v-9M411 108c0 3 10 3 10 0"
          fill="none"
          stroke="#c2d6e2"
          strokeWidth=".9"
        />
        <text x="427" y="112" fill="#d0e0e9" fontFamily="ui-monospace,monospace" fontSize="8">
          DATA
        </text>
        <rect
          x="404"
          y="132"
          width="85"
          height="26"
          rx="4"
          fill="#203a4d"
          fillOpacity=".68"
          stroke="#7f9fb5"
          strokeOpacity=".3"
        />
        <path
          d="M412 141h8v8h-8zM414 143h4M414 146h4"
          fill="none"
          stroke="#abc5d6"
          strokeWidth=".8"
        />
        <text x="427" y="148" fill="#b7cbd8" fontFamily="ui-monospace,monospace" fontSize="8">
          CACHE
        </text>
        <rect
          x="404"
          y="168"
          width="85"
          height="26"
          rx="4"
          fill="#203a4d"
          fillOpacity=".5"
          stroke="#7f9fb5"
          strokeOpacity=".25"
        />
        <path d="M412 187v-8l3-3 3 5 3-3" fill="none" stroke="#abc5d6" strokeWidth=".9" />
        <text x="427" y="184" fill="#a9c0cf" fontFamily="ui-monospace,monospace" fontSize="8">
          METRICS
        </text>
      </g>

      {/* routed connections */}
      <g
        fill="none"
        stroke="url(#flow-line)"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M128 109h22q9 0 9 9v7q0 9 9 9h6" />
        <path d="M128 145h46" />
        <path d="M128 181h22q9 0 9-9v-7q0-9 9-9h6" />
        <path d="M347 111h23q10 0 10 10v5q0 10 10 10h3" />
        <path d="M347 147h46" />
        <path d="M347 184h23q10 0 10-10v-5q0-10 10-10h3" />
      </g>
      <g fill="#c3d8e4" stroke="#172c3c" strokeWidth="2">
        <circle cx="166" cy="134" r="3.2" />
        <circle cx="354" cy="147" r="3.2" />
      </g>
      <g fill="#7998ad" fontFamily="ui-monospace,monospace" fontSize="7.5" letterSpacing="1">
        <text x="20" y="229">INGRESS</text>
        <text x="220" y="229">PROCESSING</text>
        <text x="418" y="229">STORAGE</text>
      </g>
      <path d="M20 237H500" stroke="#86a8bf" strokeOpacity=".22" />
      <g stroke="#91b3ca" strokeOpacity=".42" strokeWidth="1">
        <path d="M20 233v8M128 233v8M174 233v8M347 233v8M393 233v8M500 233v8" />
      </g>
      <g fill="#8faabd" fontFamily="ui-monospace,monospace" fontSize="7.5">
        <text x="20" y="258">LAYERED DESIGN</text>
        <text x="211" y="258">OBSERVABLE SYSTEMS</text>
        <text x="424" y="258">MODULAR</text>
      </g>
    </svg>
  )
}
