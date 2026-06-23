# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mercadolibre.spec.ts >> mercadoLibre
- Location: tests\mercadolibre.spec.ts:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('ol.ui-search-layout')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('ol.ui-search-layout')

```

```yaml
- banner:
  - button "Menú de atajos"
  - link "Mercado Libre Perú - Donde comprar y vender de todo":
    - /url: //www.mercadolibre.com.pe
  - search:
    - text: Ingresa lo que quieras encontrar
    - combobox "Ingresa lo que quieras encontrar": Iphone
    - button "Buscar":
      - img "Buscar": 
  - link "Primera compra con envío gratis y hasta S/25 de descuento":
    - /url: https://listado.mercadolibre.com.pe/_Container_nb-mas-comprados-2026#origin=banner-menu&me.audience=unknown&me.bu=3&me.bu_line=26&me.component_id=banner_menu_web_ml&me.content_id=BANNER_MENU_WEB_CUPON_NB_UNKNOWN_2025&me.flow=-1&me.logic=user_journey&me.position=0
    - img "Primera compra con envío gratis y hasta S/25 de descuento"
  - button " Enviar a Lima Metropolitana"
  - list:
    - listitem:
      - button "Categorías"
    - listitem:
      - link "Ofertas":
        - /url: https://www.mercadolibre.com.pe/ofertas#nav-header
    - listitem:
      - link "Cupones":
        - /url: https://www.mercadolibre.com.pe/cupones#nav-header
    - listitem:
      - link "Moda":
        - /url: https://www.mercadolibre.com.pe/c/ropa-y-accesorios#nav-header
    - listitem:
      - link "Mercado Play Gratis":
        - /url: https://play.mercadolibre.com.pe/?origin=navigation_menu_web#nav-header
    - listitem:
      - link "Vender":
        - /url: https://www.mercadolibre.com.pe/syi/core/list#nav-header
    - listitem:
      - link "Ayuda":
        - /url: https://www.mercadolibre.com.pe/ayuda#nav-header
  - navigation "Menú de usuario":
    - list:
      - listitem:
        - link "Crea tu cuenta":
          - /url: https://www.mercadolibre.com.pe/registration?confirmation_url=https%3A%2F%2Fwww.mercadolibre.com.pe%2F#nav-header
      - listitem:
        - link "Ingresa":
          - /url: https://www.mercadolibre.com/jms/mpe/lgz/login?platform_id=ML&go=https%3A%2F%2Fwww.mercadolibre.com.pe%2F&loginType=explicit&client_id=6280072776285528#nav-header
      - listitem:
        - link "Mis compras":
          - /url: https://myaccount.mercadolibre.com.pe/purchases/list#nav-header
  - link "0 productos en tu carrito":
    - /url: https://www.mercadolibre.com.pe/gz/cart/v2
- main:
  - heading "Mercado Libre" [level=1]
  - region "novedades principales":
    - button "Anterior"
    - group "1 de 7":
      - link "Pasión mundialera en Mercado Libre":
        - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=ceS6hD2hhLMq9WElmE4PTeGWvUHSHx86iXzeUHmgu-mWYYkbnP9eXDG-fumJ6lZEyKQiwtix-a19tsUXJG7LpJMpmymJzkpyHy0Bd606S6ef2dbN22tUIUxbtZmcF2btonlWjuxPYACPWN8n_F6D1Q7WLAC8TGu4bAnL_c7zCEZ1haKo6SZpQDxxc6U92wV0YtnHDfLyAHGCq4WHcqO9XWw-ben8kcWBkkJLoHMMUnlQejnk-BA1h45Y11ZZs-8C-x1y9_s2kHWotmYjt7mmVx6KG03H2a4zJjZr6fmVMv-JHzzMe7NdOCzb0hAIl2LG-5B_gfk_9666uzqOQLe5xjsggdP5yxRYJm3lj-4PBptYIGNT14BmbR8laBEqMGYsUWofTQOINiKDx-a6i-z54FzyIQ0B9mjS-jbyRPDdDuhKqApdW_g8zQs7O2UHd-X6pm29zkfU1Wz_ommPyWu9SRdkruIbzGukvRz4KXlgo5k4Kj4hvNg7kIieJD9KH9w8VWgNDKOdqW94BH92UmrAc53NJ4BzjWfd_JOUASSqLt010qPac1ce3CQCzxhdL5hf_Z3GmKxIxbHpwc5quV0r6lBTUDC6quus45AY1loRTzuzZM_dBoVlwrZRzdBCVwS2Y5wyE3N0dG2EX0H7gGb599Bf36l6rp5NifUXcgdih2B9AeZRcuIZixVrFcxOTVAAt-BVGQQjAz44fKefEpG-5pfG9uRxDNJyufXmXplkWRGViMLGbarz_BrTV0uI6lSCHUGLVOMTwaYRUUh5SH2T_RBEvi9f1SZ78DOxAlKbaP5SRRI#c_id=/home/exhibitors-carousel/element&c_campaign=display%2Fclicks%2FMPE%2Fcount&c_element_order=1&c_uid=623a671f-49e5-4c53-930e-19d5a274c70f
        - img "Pasión mundialera en Mercado Libre"
    - button "Siguiente"
  - region "Tus accesos dinámicos":
    - button "Anterior" [disabled]
    - group "1 de 9":
      - heading "Ingresa a tu cuenta" [level=2]
      - text: Disfruta de ofertas y compra sin límites.
      - link "Ingresar a tu cuenta Ingresa a tu cuenta":
        - /url: https://www.mercadolibre.com/jms/mpe/lgz/msl/login?site_id=MPE#da_id=registration&da_position=0&id_origin=/home/dynamic_access&da_sort_algorithm=static
    - group "2 de 9":
      - heading "Ingresa tu ubicación" [level=2]
      - text: Consulta costos y tiempos de entrega.
      - button "Ingresar ubicación Ingresa tu ubicación"
    - group "3 de 9":
      - heading "Menos de S/100" [level=2]
      - text: Descubre productos con precios bajos.
      - link "Mostrar productos Menos de S/100":
        - /url: https://www.mercadolibre.com.pe/ofertas?price=0.0-100.0&container_id=MPE779367-1&search_mode=collapsed&cart_mode=default&navigationcp_mode=default&bar_left_button_style=back&back_action=close&authentication_mode=optional&webkit-engine=2#da_id=low_price_products&da_position=2&id_origin=/home/dynamic_access&da_sort_algorithm=static
    - group "4 de 9":
      - heading "Más vendidos" [level=2]
      - text: Explora los productos que son tendencia.
      - link "Ir a Más vendidos Más vendidos":
        - /url: https://www.mercadolibre.com.pe/mas-vendidos#da_id=top_sales&da_position=3&id_origin=/home/dynamic_access&da_sort_algorithm=static
    - group "5 de 9":
      - heading "Compra protegida" [level=2]
      - text: Puedes devolver tu compra gratis.
      - link "Cómo funciona Compra protegida":
        - /url: https://www.mercadolibre.com.pe/compra-protegida/#da_id=protected_buy&da_position=4&id_origin=/home/dynamic_access&da_sort_algorithm=static
    - group "6 de 9":
      - heading "Tiendas oficiales" [level=2]
      - text: Encuentra tus marcas preferidas.
      - link "Mostrar tiendas Tiendas oficiales":
        - /url: https://www.mercadolibre.com.pe/tiendas-oficiales#da_id=official_stores&da_position=5&id_origin=/home/dynamic_access&da_sort_algorithm=static
    - button "Siguiente"
  - link "HOGAR LO MEJOR PARA ORGANIZAR TU CASA ¡compra ahora!":
    - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=9RnrGOb914uxEYWKQXa38SWb3NHcA8Ln9FDTQ9HmO3ApzArDVz6KbRkt4KrqPzaLxts-Ae4vgXPUbfvPo52iW9OS6yO9erhXSnBChftcfzb4L7xre0yCE3z8Q5_0snaaLRPpznUd_139CXwYBfHhB0W0kQ1iO2BUya07xaCwbzhdNLHBaxB3AmMtghXh27ehCf6Gkdr9RCG4V-a3E-F1MALCVooUhQEU3L7QJToEVFzOJ2rmm8CCY2d29XdDcjONFsKcOEdJfXndmRYTov1fuIdZEcnxo92CHAJs--yjwPKEDiCj_1UN-RStjbVUc7T5FnamgusQen6mVs02ly66mQKEAiuM78DaDmHP_S-QGrCVbicrTdfEJv7kmGeKhu9_6XlcWU39XrCib6IY5LdhbOOUNOkryEz8hOKnR9L22lO2thI1myGuCWZ36GJK_VH89HpwBMuUhP7E_qcUMCPxXYv-mCW6aFxtFOwo6uc4W9eixCtb44DEFzwo_YaD4tmk9ptnFs7pyo8goCwZkbFGB4BzfeSaZUhttSdPBWD3Pxeu94cxJhZYpjTBqu5OpcUYgSnzmTrqW077FH8czeVCVIfp6IrCdrob7IIcM7LSfbqmkC7I6ioAec7II3ZbU2pQ5Uk_SGFug8HbYPqZQPTgxLeSHCHpg0lXO5TbAYf9kl6pSQeYp5wB-eTldkvsy4EzDr2TvRiUG1sieYjrnckw0kEQ3uMwnwPucLzOQGx1Zks05r5ygZ6v39pLkHaksXdwXUZgmfYPo70lIUvbKvi5AZAs5dS6xh8tbCcKOvkfIjOqnkbIMt0YkUxzzaXl
    - text: HOGAR
    - heading "LO MEJOR PARA" [level=2]
    - heading "ORGANIZAR TU CASA" [level=2]
    - text: ¡compra ahora!
  - link "TECNOLOGÍA ENCUENTRA TU PRÓXIMO CELULAR ¡lo quiero!":
    - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=ok_JObFLuVDiasE76SAwWHhYlwmiJpF4M1N7Eg09CXw5CjRqFRucBPFsNhn9n3zUrvlbWaWIjQxjAgY8ITuw5HnL5640FpL738FWbiiNcw-Rf5ELn5kG6hLBkWsWswkUu3foAi78jQAu2oOtcyMsgVE9calLlC7BYps_4YbmhNIxAkSUdD-qrdzSfi6dR2bzNENNDz3qA-KuEk28_xnAc1rAM1ehwXHIWh0fIntqyDZi4qqmEpQK4a0271swtHRIZS1xN3LkUzLjeq3sRKMQAk3eB04zqU2wlpa2v_O7HuQD8kjQBv3ozIjs1PEjzts3BuyjCRico8-DdEhfn5r-E4VDG-Lbu3Izj3kBF77dKdbfbhBTGpQfJU_mdoUzxf4PkVh4-fqI1iD68-b4on19ltvP820Nwr9OIPOfcrE3eEstc9EgjtMUyGV2y5bbCgxoZOdL0pkniACgmi_CYd-HbwNm3S4PrPxxzQuTbBesI_-pGoseSzuxQu9JGqDsrQvLbXU-a_iNRMdyBkn5RUWxOZyzFm7v6oaHyKKCzUhvPdRydOL8YtMjVn2ig7px4qsPPT7FiPwmYOuBsH5ySZaxMU3SpcK5HocaYpGEnk99Z3fnJ2DN_0Y-YMrajKhm0vyRKMQXr2CPRF9da_w1Q0IL7Vhnscx3obbAuyxjjdzJ4XWEvuIh6mtDoWxcnXgojIjvcwDtU4ZQsM9AXHwziLVPRGXbjedQbT6jxePsTnqp5VnNXjuiPZxDaWNQpb16VUtgA9KHZbZ5SrqsNr-K0lEXP9et2SKri7Qbeu8-Q1DdzSnWfntPIKhnfVwkfjC7VoypAs7zzN4Pq61_n4-2OsFAe4oeiOo_WBOCZyCctW9DBJxpfB2LqPlpOJOf8K-SRiNn5pc4HuH-ZU-n9Sn6onTsxKGdADmi5uq5d4JiZKO4QPZxKi7-_QTPDcgz3nnotb4aODPI_AzviG8qnZlNZ6aXAPUFluDWefeqc5hytKZvcJd3cm4PYCrEGmUXlWsrvgn0JhM0RN25H1WLmjbIFa-t767YWgTTNxwRYweoD5reEgpmeHtqsn7_H9c0hdxnCl8K96HT4EoERXRql-bJVQ4kmiZGXDgOAa0L-80m6-5n1dW6BkxDbDIAJ2jtlbz-xPUT_BgW7vF9nZ1SrH8hzaesbOq9c4IQzth75unWO8yJ65QWeA0mx_X0V-soXZ1nQgFEkKw
    - text: TECNOLOGÍA
    - heading "ENCUENTRA TU" [level=2]
    - heading "PRÓXIMO CELULAR" [level=2]
    - text: ¡lo quiero!
  - img "Una Noche en el Museo"
  - link "Mercado Play ¡Series y películas también en TV! gratis Ir a Mercado Play":
    - img "Mercado Play"
    - text: ¡Series y películas también en TV! gratis
    - button "Ir a Mercado Play"
  - link "Tráiler de Una Noche en el Museo que se reproduce automáticamente":
    - paragraph: Una Noche en el Museo
    - img "Una Noche en el Museo"
  - button "Reproducir ahora"
  - button "Anterior" [disabled]
  - group "1 de 4":
    - heading "Confort y estilo para jugar" [level=2]:
      - link "Confort y estilo para jugar":
        - /url: https://listado.mercadolibre.com.pe/_Container_sillas-y-escritorios-gamer#me.audience=all&me.bu=3&me.bu_line=26&me.component_id=collections_web_ml_0&me.content_id=CC_WEB_SILLAS_ESCRITORIOS&me.flow=-1&me.logic=user_journey&me.position=0&audience=all&bu=3&bu_line=26&component_id=collections_web_ml_0&content_id=CC_WEB_SILLAS_ESCRITORIOS&flow=-1&logic=user_journey&position=0
        - paragraph: Confort y estilo para jugar
    - img "Confort y estilo para jugar"
    - link "Silla Giratorio Ergonómico Ejecutiva Oslo Color Negro Gris Oscuro Espuma":
      - /url: https://www.mercadolibre.com.pe/silla-giratorio-ergonomico-ejecutiva-oslo-color-negro/p/MPE35510638
      - img "Silla Giratorio Ergonómico Ejecutiva Oslo Color Negro Gris Oscuro Espuma"
    - link "Silla Gamer Extingtion Masajeador Lumbar Apoya Pies - Negro Cuero Sintético":
      - /url: https://www.mercadolibre.com.pe/silla-gamer-extingtion-masajeador-lumbar-apoya-pies-negro/p/MPE61754607
      - img "Silla Gamer Extingtion Masajeador Lumbar Apoya Pies - Negro Cuero Sintético"
    - link "Escritorio Gamer Moderno Para Pc Y Consola Madesa 9424 - Negro":
      - /url: https://www.mercadolibre.com.pe/escritorio-gamer-moderno-para-pc-y-consola-madesa-9424-negro/p/MPE24250183
      - img "Escritorio Gamer Moderno Para Pc Y Consola Madesa 9424 - Negro"
    - link "Escritorio Gamer Moderno Para Pc Y Consola - Negro":
      - /url: https://www.mercadolibre.com.pe/escritorio-gamer-moderno-para-pc-y-consola-negro/p/MPE25397009
      - img "Escritorio Gamer Moderno Para Pc Y Consola - Negro"
  - group "2 de 4":
    - heading "Todo para disfrutar en casa" [level=2]:
      - link "Todo para disfrutar en casa":
        - /url: https://listado.mercadolibre.com.pe/_Container_mejores-ofertas-de-tv-y-audio#me.audience=all&me.bu=3&me.bu_line=26&me.component_id=collections_web_ml_1&me.content_id=CC_WEB_TV_AUDIO1&me.flow=-1&me.logic=user_journey&me.position=1&audience=all&bu=3&bu_line=26&component_id=collections_web_ml_1&content_id=CC_WEB_TV_AUDIO1&flow=-1&logic=user_journey&position=1
        - paragraph: Todo para disfrutar en casa
    - img "Todo para disfrutar en casa"
    - link "Smart Tv Samsung 75'' Mini Led M70h Vision Ai (2026)":
      - /url: https://www.mercadolibre.com.pe/smart-tv-samsung-75-mini-led-m70h-vision-ai-2026/up/MPEU4017525749
      - img "Smart Tv Samsung 75'' Mini Led M70h Vision Ai (2026)"
    - link "Parlante Huawei Sound Joy, Bluetooth 5.1 Portátil Ip67 26hrs Color Verde":
      - /url: https://www.mercadolibre.com.pe/parlante-huawei-sound-joy-bluetooth-51-portatil-ip67-26hrs-color-verde/p/MPE21724138
      - img "Parlante Huawei Sound Joy, Bluetooth 5.1 Portátil Ip67 26hrs Color Verde"
    - link "Smart Tv 50 Tcl 4k Uhd 50v6c":
      - /url: https://www.mercadolibre.com.pe/smart-tv-50-tcl-4k-uhd-50v6c/p/MPE47077501
      - img "Smart Tv 50 Tcl 4k Uhd 50v6c"
    - link "Smart Tv 55 Tcl 4k Qled Mini Led 55c6k":
      - /url: https://www.mercadolibre.com.pe/smart-tv-55-tcl-4k-qled-mini-led-55c6k/p/MPE50167055
      - img "Smart Tv 55 Tcl 4k Qled Mini Led 55c6k"
  - group "3 de 4":
    - heading "Renueva tu cocina con estilo" [level=2]:
      - link "Renueva tu cocina con estilo":
        - /url: https://listado.mercadolibre.com.pe/_Container_menaje-2026#me.audience=all&me.bu=3&me.bu_line=26&me.component_id=collections_web_ml_2&me.content_id=CC_WEB_MENAJE_COCINA1&me.flow=-1&me.logic=user_journey&me.position=2&audience=all&bu=3&bu_line=26&component_id=collections_web_ml_2&content_id=CC_WEB_MENAJE_COCINA1&flow=-1&logic=user_journey&position=2
        - paragraph: Renueva tu cocina con estilo
    - img "Renueva tu cocina con estilo"
    - link "Bandeja De Bambú Pack X2 De 38 X 25 Madera":
      - /url: https://www.mercadolibre.com.pe/bandeja-de-bambu-pack-x2-de-38-x-25/up/MPEU3247010869
      - img "Bandeja De Bambú Pack X2 De 38 X 25 Madera"
    - link "2x Taper Contenedor Acero 2100ml Para Microondas Plateado":
      - /url: https://www.mercadolibre.com.pe/2x-taper-contenedor-acero-2100ml-para-microondas/p/MPE61750013
      - img "2x Taper Contenedor Acero 2100ml Para Microondas Plateado"
    - link "Juego De Ensaladera Bowl Acero Inoxidable Aquila 7pz -je3993 Plata":
      - /url: https://www.mercadolibre.com.pe/juego-de-ensaladera-bowl-acero-inoxidable-aquila-7pz-je3993/p/MPE29266968
      - img "Juego De Ensaladera Bowl Acero Inoxidable Aquila 7pz -je3993 Plata"
    - link "Vaso Kero Cusqueña X4 Und Transparente":
      - /url: https://www.mercadolibre.com.pe/vaso-kero-cusquena-x4-und/up/MPEU2474923985
      - img "Vaso Kero Cusqueña X4 Und Transparente"
  - button "Siguiente"
  - link "ZAPATILLAS EL PAR QUE ESTABAS BUSCANDO ¡compra ahora!":
    - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=Vzgwn6rdtGIl68B_Qi1ZxXm5Inw0aBgkXOAsKby-bGOikmfiAy7778YDFJKU5Y9rEgwHwv8F_Ont_kfZkcArHqRsOQWH0Boi5qTMSdyQutm2i2uDRu4x15OkYd579GL04naclq63O1wAfPqRooHs2N2A4fZYA9ftwCqoK2NQywi-I3waXrjeNNrxkdPSluw88GPlZpou0e3aNnAih_yTHEfevg0ah5151HyIdlzUHTSY5KCtQBpQlmTOwrNKqLmwAyO1oVBiSEriLZQWd5BLWBoOoAFLbuBgkV5y3Fq82zLBWLUcHiUqooyByN-CQuY_X1nhXTfbakEpEIHu2_Joz10iubfaTkJp8K9bkAaz1yps6TgLeUqtdzbOxWkIWu3leeUJXc2TbOAYosVT75APwAmgAOeWE7JksfW4fUj7z6r47YKjlKSp4CEL9iUNirbjW-IDcMxX6AOEYv_7BM4ZSn0Cc__yRZKmt9CNRMgzcvHJswTDlii_EkWFQ8P7-HtOxiVq3DCGXRLR9u2_jkJBzXTOxyTCVV-6OAJ81pWiX1ra3AKovlBiPeNK-rcA6iYU4g3u6ayG2D0LLZGAECNAnRaRKqL9iIdI6Hl4SKJ5142JTL_qa_OH15FDixQSwJbOmIV1m4J8aP6pcghxzDLTeyMkcLEEB5QJu5wqlzMI3emY13WztXQ3_nTgItrDPlqHk1s4_HQOHYD3ZldDxp1RqtkM_NKD54J9uiV98vd8Vx-O8DOvUBRJKV78hkUvVcjV06dhHs9fQAlBwfj5Qu80FwTFbLc_mg0Zjg_8jAjUxia_M3P0JvrdgROD
  - link "HOGAR LO MEJOR PARA ORGANIZAR TU CASA ¡compra ahora!":
    - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=5TI7qfnILdXk_xNApL58CUQ_pEDSEE1owmW_RXCOvL1FI8WiCtMs0qzEOSU2IC1vUyhVLEOH9gzk0_jeoJjxjAmFN4YD-XK98vMR1jJ_tDMQakOdayhV9yF4JJ0leIYzffv1ApMhzsYDcbLEbMWItZGGmnCqw0U6yP4V4LtAGzawsD90dDvVfFRFGVBKZlxuUOUoUahZaqiVe4s2Yzp290Xsl77RpHoQauujvIS58SgoRfWGUkVvoleRKC0yAZkwtLJjGFSBrj724jpHHmJ1cp7DJ45V9YY_04UvuxLEn8FXYKYhYS1GNEAmh9P8zQFNy-QaBjHMPMeRwBMz2E8U77P7X_8Z9QPzSDOE9YwbHyaxdrfJ8MHWOx3PEnFjNav3y-xEokafkCIgzDPcYn6QXThRUxI26qCWdZNGms3TPIyPoyVGlPJO1T_MWERuMIwcujz_LkjI_NnQvtJy5fF_2hP4u5USofgJh1MJYc6RwRpMSlP3GkXXpTR4pilbKQzf9kDbU1k7EjLJLoT-Ju9UNgkjexnrp0EGb_hJGivE35rF69NTRWDDAe5htCLo1JVu7DgWSXas-TPi0-oApIyXHRfEfmTQe4i4A2SjYyeKHuX01L3G7hFNk93potovYfGn47yWYNUPYRt66gTSGJxZjGjeCJxtZQm7_1Pp8PhuD39ixEAujC--nm_cu_OK5I8A7l-sDKDiTrwFv9jbmBbEDGR1mZ61pBgt5LIi02ajkpkNgg79xzZ3S9AAalwZk_WfnWd5IWJJlFzv_MsHK7tpgSiJaafIx0wmTfvWn6nA8urC3hB3PvcXq06_eijOeqRcoNZb
  - link "COMPUTACIÓN TECNOLOGÍA LISTA PARA ACOMPAÑARTE ¡ver productos!":
    - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=_up7sb82qCSakCeLLFDG-wVa0g2266RqV1_o3XwyGXkp5m4z3D4jTb2i6YiGG6sUWgvo5ke3MRowV9W4iNtYcQduNgWWt7DW1bBxaS8run6T-8WfF7JHOYhXLOLjrFyQIhB9R-QTQgU7NwYzlgoHoiyjpDzxtqTSwvI_4YKr6tr_13fzR722giESlRtkOWR7hcFbkH7Cdx8d1uSABqyxkMTaGyiTOD29OVYRNQqkjACKqO4fFGvwl-5RxQ8gODdFR9tfE2RdNtQqrzKa5W9SiB_yHeP4Nl1d2Z69u6mBtyKJMLFBnxLYuYb612z9U6oX0rWSlnq0XIJt_QFisE9nEA9YW5hYI6gfkpp_iT24zfsHkG1GW3yt9FtXa9R-SYISKMp8q3fhXIeg5RA_zS973kT6AEJcfdSnrycs3neIqYY0djgel28de5i7cnERVLA8nRUOBNq6FaMXjoBt4ewNW9U97gBMCcrctmlftRlHqmZYu495N2elATisYvUj7RyPtSLvmDdSqtPLESlUY1Jh4TNwHriaf67TIMGeAOeZuSdVWubusQaYIn9hg0t5DSkXMo8qJ05YH06vt8Bdq3_cQyPrwrAKxGqKea__-5ARN4B-o1SNo3xM-ZA59Vs6NIi3XRzp6x6qV_q_erkUMsY_XdciL_6mIIwuflXY1bngJ36JOr9aWYRZZCdGrdiTFiP1Tc2OmhG1EYWMlBQUPlG5KTRyGvkw0LElsViSClITD0IScTQmkiVW4RulfwqcF1U2aCf712iVF5IsQlMc7IqEq5i5InyJA9NLqIifPq-VJmX0VjCRwQ4H7TSuS4dp2so
  - link "VEHÍCULOS ENCUENTRA TU MOTO IDEAL ¡ingresa ahora!":
    - /url: https://click1.mercadolibre.com.pe/display/clicks/MPE/count?a=o_SSY8ZTk6zC1xmpaQOulITAaO8ttYRgtwJhSO_if4LckHb2OkA33tnkYSvUXYIskzhPN2CYt5AwVUoQYhYV5vyIoaJ695A6oudj8K7qupmzklkEWXB7CRN29zVwTDak2Mq9g5pG79l_XmDyYgpbHBVeKsFtM0ygeWoGPnyfJu7HvAg-3XGJL0xdmpLZ5sb2SWkLSYrVuLJOHLOc99gvo209HI3QqUcxlLXmRb7o1L6XW09sdtRpcEKkFkHFNoIGq_JJsP0icJXbFPD5ode7VbOFPauaai4aY6uhP2qm5cCbieUEbWZ6mFry6RC0n5f_JGp9apIjJPludowvPA7fHHqMB1sZVy5AyhACQO6H-PVKF6hsL7-Xe8k7MaAbUJvAkI2L33M4xBMbkdSP9zHiaYZfMNjmxz1Vv96idoio5Dcgrcpc1BjlI1FiV3opZqYU0PbltxJlT19IxsXABJxasNoqIuydFRLMbvGxxw93DsCkboKAsp6eK0x0eyxs6YAVDgVqetq0jJ-D3CHykCHKFGYoN-1ZZaPfw3BFDt6qRO3Ds0W061PGnQzZzY7bueKhInI-y6WyYALOyVMyMvVHmY3rIaouYef8y_BSSCqxfrpD27WKvGufT6HLYDyErjqOfcrj_uyXGSWODdB2kcJvp_k4pzN0C3fWzsIUpVu6OQ5O5ilIedcLX32wQf6jQBbFVED_lNvaQavONifCS6X1BouuAEbQ0iZsOL8nYSPYxfSfG5yGzAf9RaMuK90TLQ4DLgpvUURLQg_0CZ15FuzvQxKGH5o8Neh8c05PRCGi8rh8CtX6soo
  - heading "Categorías" [level=2]
  - link "Mostrar todas las categorías":
    - /url: https://home.mercadolibre.com.pe/categories
  - button "Anterior" [disabled]
  - group "1 de 11":
    - paragraph:
      - link "Autos, Motos y Otros":
        - /url: http://www.mercadolibre.com.pe/vehiculos/#c_id=/home/categories/element&c_category_id=MPE1743&c_uid=838f8771-0eb0-47e5-9909-ff55e82509ad
    - paragraph:
      - link "Accesorios para Vehículos":
        - /url: https://www.mercadolibre.com.pe/c/accesorios-para-vehiculos#c_id=/home/categories/element&c_category_id=MPE1747&c_uid=7e42c99a-0936-4577-bd5a-476a2fb01555
    - paragraph:
      - link "Hogar, Muebles y Jardín":
        - /url: https://www.mercadolibre.com.pe/c/hogar-muebles-y-jardin#c_id=/home/categories/element&c_category_id=MPE1574&c_uid=0eb300c7-227b-4b28-ae77-800880e35f67
  - group "2 de 11":
    - paragraph:
      - link "Celulares y Teléfonos":
        - /url: https://www.mercadolibre.com.pe/c/celulares-y-telefonos#c_id=/home/categories/element&c_category_id=MPE1051&c_uid=f0e14d0b-95b9-4515-9b0f-7bba06fad126
    - paragraph:
      - link "Ropa y Accesorios":
        - /url: https://www.mercadolibre.com.pe/c/ropa-y-accesorios#c_id=/home/categories/element&c_category_id=MPE1430&c_uid=bddce3d5-5b99-4c50-a668-3ef7980d48ab
    - paragraph:
      - link "Computación":
        - /url: https://www.mercadolibre.com.pe/c/computacion#c_id=/home/categories/element&c_category_id=MPE1648&c_uid=e3a703ba-d684-49ca-b190-4a457103a587
  - group "3 de 11":
    - paragraph:
      - link "Electrodomésticos":
        - /url: https://www.mercadolibre.com.pe/c/electrodomesticos#c_id=/home/categories/element&c_category_id=MPE1575&c_uid=3a51e222-9f7f-4bc4-a910-93c538dae516
    - paragraph:
      - link "Deportes y Fitness":
        - /url: https://www.mercadolibre.com.pe/c/deportes-y-fitness#c_id=/home/categories/element&c_category_id=MPE1276&c_uid=5b2b24f1-fae8-4f43-a5d3-bf234f40db92
    - paragraph:
      - link "Inmuebles":
        - /url: http://www.mercadolibre.com.pe/inmuebles/#c_id=/home/categories/element&c_category_id=MPE1459&c_uid=fbf0ac8b-1906-4dd7-b187-1538d4f317e4
  - group "4 de 11":
    - paragraph:
      - link "Herramientas":
        - /url: https://www.mercadolibre.com.pe/c/herramientas#c_id=/home/categories/element&c_category_id=MPE127606&c_uid=14f548a4-a86e-42b7-badb-286d3ea14b2d
    - paragraph:
      - link "Belleza y Cuidado Personal":
        - /url: https://www.mercadolibre.com.pe/c/belleza-y-cuidado-personal/#c_id=/home/categories/element&c_category_id=MPE1246&c_uid=9e51d57b-ad57-4be1-9a7b-ad011920adf9
    - paragraph:
      - link "Electrónica, Audio y Video":
        - /url: https://www.mercadolibre.com.pe/c/electronica-audio-y-video#c_id=/home/categories/element&c_category_id=MPE1000&c_uid=98f6f85b-6772-43df-8cdd-4c2c117a33e3
  - button "Siguiente"
  - heading "Paga con Mercado Pago" [level=2]
  - paragraph: Usa Mercado Pago, la solución de Mercado Libre para pagar de forma segura y con el medio de pago que prefieras.
  - link "Cómo pagar con Mercado Pago":
    - /url: https://www.mercadolibre.com.pe/pagar-online-con-mercadopago/
  - heading "Envío gratis desde S/ 39" [level=2]
  - paragraph: Compra con envíos de Mercado Libre y disfruta de envíos gratis en miles de productos.
  - heading "Seguridad, de principio a fin" [level=2]
  - paragraph: ¿No te gusta? ¡Devuélvelo! En Mercado Libre, no hay nada que no puedas hacer, porque estás siempre protegido.
  - link "Cómo te protegemos":
    - /url: https://ayuda.mercadolibre.com.pe/seguridad
  - link:
    - /url: https://www.mercadolibre.com.pe/ayuda/libro-de-reclamaciones_4623#c_id=/home/complaints&c_uid=45e28ede-e765-4062-a6e2-5b647900941c
- heading "Productos más buscados" [level=3]
- list:
  - listitem:
    - link "aire acondicionado portatil":
      - /url: https://listado.mercadolibre.com.pe/aires-acondicionados-portatil
    - text: "-"
  - listitem:
    - link "airpods":
      - /url: https://listado.mercadolibre.com.pe/airpods
    - text: "-"
  - listitem:
    - link "airpods pro":
      - /url: https://listado.mercadolibre.com.pe/airpods-pro
    - text: "-"
  - listitem:
    - link "airpods pro 2":
      - /url: https://listado.mercadolibre.com.pe/airpods-pro-2
    - text: "-"
  - listitem:
    - link "camaras de seguridad":
      - /url: https://listado.mercadolibre.com.pe/camara-vigilancia
    - text: "-"
  - listitem:
    - link "chromecast":
      - /url: https://listado.mercadolibre.com.pe/chromecast
    - text: "-"
  - listitem:
    - link "frigobar":
      - /url: https://listado.mercadolibre.com.pe/frigobar
    - text: "-"
  - listitem:
    - link "gopro":
      - /url: https://listado.mercadolibre.com.pe/go-pro
    - text: "-"
  - listitem:
    - link "grabadora de voz":
      - /url: https://listado.mercadolibre.com.pe/grabador-voz
    - text: "-"
  - listitem:
    - link "honor":
      - /url: https://listado.mercadolibre.com.pe/honor
    - text: "-"
  - listitem:
    - link "honor 8x":
      - /url: https://listado.mercadolibre.com.pe/honor-x8
    - text: "-"
  - listitem:
    - link "horno electrico":
      - /url: https://listado.mercadolibre.com.pe/horno-electrico
    - text: "-"
  - listitem:
    - link "iphone 8 plus":
      - /url: https://listado.mercadolibre.com.pe/iphone-8-plus
    - text: "-"
  - listitem:
    - link "iphone 10":
      - /url: https://listado.mercadolibre.com.pe/iphone-10
    - text: "-"
  - listitem:
    - link "iphone 11":
      - /url: https://listado.mercadolibre.com.pe/iphone-11
    - text: "-"
  - listitem:
    - link "iphone 11 pro":
      - /url: https://listado.mercadolibre.com.pe/iphone-11-pro
    - text: "-"
  - listitem:
    - link "iphone 11 pro max":
      - /url: https://listado.mercadolibre.com.pe/iphone-11-pro-max
    - text: "-"
  - listitem:
    - link "iphone 12 pro":
      - /url: https://listado.mercadolibre.com.pe/iphone-12-pro
    - text: "-"
  - listitem:
    - link "iphone 12 pro max":
      - /url: https://listado.mercadolibre.com.pe/iphone-12-pro-max
    - text: "-"
  - listitem:
    - link "iphone 13 pro":
      - /url: https://listado.mercadolibre.com.pe/iphone-13-pro
    - text: "-"
  - listitem:
    - link "iphone 13 pro max":
      - /url: https://listado.mercadolibre.com.pe/iphone-13-pro-max
    - text: "-"
  - listitem:
    - link "iphone 14":
      - /url: https://listado.mercadolibre.com.pe/iphone-14
    - text: "-"
  - listitem:
    - link "iphone 14 plus":
      - /url: https://listado.mercadolibre.com.pe/iphone-14-plus
    - text: "-"
  - listitem:
    - link "iphone 16":
      - /url: https://listado.mercadolibre.com.pe/iphone-16
    - text: "-"
  - listitem:
    - link "iphone 16 plus":
      - /url: https://listado.mercadolibre.com.pe/iphone-16-plus
    - text: "-"
  - listitem:
    - link "iphone 16 pro":
      - /url: https://listado.mercadolibre.com.pe/iphone-16-pro
    - text: "-"
  - listitem:
    - link "iphone 16 pro max":
      - /url: https://listado.mercadolibre.com.pe/iphone-16-pro-max
    - text: "-"
  - listitem:
    - link "iphone se":
      - /url: https://listado.mercadolibre.com.pe/iphone-se
    - text: "-"
  - listitem:
    - link "iphone xr":
      - /url: https://listado.mercadolibre.com.pe/iphone-xr
    - text: "-"
  - listitem:
    - link "iphone xs":
      - /url: https://listado.mercadolibre.com.pe/iphone-xs
    - text: "-"
  - listitem:
    - link "laptop gamer":
      - /url: https://listado.mercadolibre.com.pe/laptop-gamer
    - text: "-"
  - listitem:
    - link "licuadora":
      - /url: https://listado.mercadolibre.com.pe/licuadora
    - text: "-"
  - listitem:
    - link "macbook":
      - /url: https://listado.mercadolibre.com.pe/macbook
    - text: "-"
  - listitem:
    - link "microonda":
      - /url: https://listado.mercadolibre.com.pe/microondas
    - text: "-"
  - listitem:
    - link "nintendo switch":
      - /url: https://listado.mercadolibre.com.pe/nintendo-switch
    - text: "-"
  - listitem:
    - link "pc":
      - /url: https://listado.mercadolibre.com.pe/pc
    - text: "-"
  - listitem:
    - link "playstation 5":
      - /url: https://listado.mercadolibre.com.pe/playstation-5
    - text: "-"
  - listitem:
    - link "redmi 9":
      - /url: https://listado.mercadolibre.com.pe/redmi-9
    - text: "-"
  - listitem:
    - link "redmi note 10":
      - /url: https://listado.mercadolibre.com.pe/xiaomi-redmi-note-10
    - text: "-"
  - listitem:
    - link "redmi note 10 pro":
      - /url: https://listado.mercadolibre.com.pe/xiaomi-redmi-note-10-pro
    - text: "-"
  - listitem:
    - link "redmi note 11":
      - /url: https://listado.mercadolibre.com.pe/celular-xiaomi-redmi-note-11
    - text: "-"
  - listitem:
    - link "redmi note 11 pro":
      - /url: https://listado.mercadolibre.com.pe/redmi-note-11-pro
    - text: "-"
  - listitem:
    - link "redmi note 8":
      - /url: https://listado.mercadolibre.com.pe/redmi-note-8
    - text: "-"
  - listitem:
    - link "refrigerador lg":
      - /url: https://listado.mercadolibre.com.pe/refrigerador-lg
    - text: "-"
  - listitem:
    - link "roku":
      - /url: https://listado.mercadolibre.com.pe/roku
    - text: "-"
  - listitem:
    - link "rolex":
      - /url: https://listado.mercadolibre.com.pe/rolex
    - text: "-"
  - listitem:
    - link "samsung a53":
      - /url: https://listado.mercadolibre.com.pe/samsung-a53
    - text: "-"
  - listitem:
    - link "samsung s21 ultra":
      - /url: https://listado.mercadolibre.com.pe/samsung-s21-ultra
    - text: "-"
  - listitem:
    - link "samsung s22 ultra":
      - /url: https://listado.mercadolibre.com.pe/samsung-s22-ultra
    - text: "-"
  - listitem:
    - link "silla gamer":
      - /url: https://listado.mercadolibre.com.pe/silla-gamer
    - text: "-"
  - listitem:
    - link "smartwatch":
      - /url: https://listado.mercadolibre.com.pe/smart-watch
    - text: "-"
  - listitem:
    - link "televisores":
      - /url: https://listado.mercadolibre.com.pe/televisores
    - text: "-"
  - listitem:
    - link "xiaomi 11t pro":
      - /url: https://listado.mercadolibre.com.pe/xiaomi-mi-11t-pro
    - text: "-"
  - listitem:
    - link "xiaomi 12 pro":
      - /url: https://listado.mercadolibre.com.pe/xiaomi-12-pro
- heading "Buscar productos por letra inicial" [level=3]
- list "Buscar productos por letra inicial":
  - listitem:
    - link "Buscar productos por letra inicial A":
      - /url: https://www.mercadolibre.com.pe/glossary/A/1
      - text: A
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial B":
      - /url: https://www.mercadolibre.com.pe/glossary/B/1
      - text: B
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial C":
      - /url: https://www.mercadolibre.com.pe/glossary/C/1
      - text: C
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial D":
      - /url: https://www.mercadolibre.com.pe/glossary/D/1
      - text: D
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial E":
      - /url: https://www.mercadolibre.com.pe/glossary/E/1
      - text: E
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial F":
      - /url: https://www.mercadolibre.com.pe/glossary/F/1
      - text: F
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial G":
      - /url: https://www.mercadolibre.com.pe/glossary/G/1
      - text: G
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial H":
      - /url: https://www.mercadolibre.com.pe/glossary/H/1
      - text: H
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial I":
      - /url: https://www.mercadolibre.com.pe/glossary/I/1
      - text: I
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial J":
      - /url: https://www.mercadolibre.com.pe/glossary/J/1
      - text: J
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial K":
      - /url: https://www.mercadolibre.com.pe/glossary/K/1
      - text: K
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial L":
      - /url: https://www.mercadolibre.com.pe/glossary/L/1
      - text: L
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial M":
      - /url: https://www.mercadolibre.com.pe/glossary/M/1
      - text: M
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial N":
      - /url: https://www.mercadolibre.com.pe/glossary/N/1
      - text: "N"
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial O":
      - /url: https://www.mercadolibre.com.pe/glossary/O/1
      - text: O
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial P":
      - /url: https://www.mercadolibre.com.pe/glossary/P/1
      - text: P
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial Q":
      - /url: https://www.mercadolibre.com.pe/glossary/Q/1
      - text: Q
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial R":
      - /url: https://www.mercadolibre.com.pe/glossary/R/1
      - text: R
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial S":
      - /url: https://www.mercadolibre.com.pe/glossary/S/1
      - text: S
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial T":
      - /url: https://www.mercadolibre.com.pe/glossary/T/1
      - text: T
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial U":
      - /url: https://www.mercadolibre.com.pe/glossary/U/1
      - text: U
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial V":
      - /url: https://www.mercadolibre.com.pe/glossary/V/1
      - text: V
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial W":
      - /url: https://www.mercadolibre.com.pe/glossary/W/1
      - text: W
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial X":
      - /url: https://www.mercadolibre.com.pe/glossary/X/1
      - text: X
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial Y":
      - /url: https://www.mercadolibre.com.pe/glossary/Y/1
      - text: "Y"
  - listitem: "-"
  - listitem:
    - link "Buscar productos por letra inicial Z":
      - /url: https://www.mercadolibre.com.pe/glossary/Z/1
      - text: Z
- heading "Más información " [level=2]:
  - button "Más información "
- contentinfo:
  - text: Copyright © 1999-2026 MercadoLibre Perú S.R.L.
  - navigation:
    - list:
      - listitem:
        - link "Trabaja con nosotros":
          - /url: https://careers-meli.mercadolibre.com/?utm_campaign=site-mpe&utm_source=mercadolibre&utm_medium=mercadolibre
      - listitem:
        - link "Términos y condiciones":
          - /url: https://www.mercadolibre.com.pe/ayuda/terminos-condiciones-uso-pe_2280
      - listitem:
        - link "Promociones":
          - /url: https://www.mercadolibre.com.pe/l/promociones
      - listitem:
        - link "Cómo cuidamos tu privacidad":
          - /url: https://www.mercadolibre.com.pe/privacidad
      - listitem:
        - link "Accesibilidad":
          - /url: https://www.mercadolibre.com.pe/accesibilidad
      - listitem:
        - link "Ayuda":
          - /url: https://www.mercadolibre.com.pe/ayuda
  - paragraph: Avenida Victor Andrés Belaunde N°332 oficina 702, San Isidro, Lima, Perú.
  - link "Mercado Libre":
    - /url: https://hp.mercadolibre.com/?p=ML&s=MPE&d=desktop
- region:
  - paragraph:
    - text: Usamos cookies para mejorar tu experiencia en Mercado Libre. Consultar más en nuestro
    - link "Centro de Privacidad.":
      - /url: https://www.mercadolibre.com.pe/privacidad#tech-and-cookies
  - button "Aceptar cookies"
  - button "Configurar cookies"
- iframe
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('mercadoLibre', async ({ page }) => {
  4  | //page.goto , le indico que navege-
  5  | // se trata de imitar todo lo que se hace
  6  |     await page.goto('https://www.mercadolibre.com.pe/');
  7  | 
  8  | // me permite localizar , me permite localizar un elemento dentro de la página
  9  |     await page.locator('input[id=\'cb1-edit\']').fill('Iphone')
  10 | // vamos hacer enter sobre la caja de texto
  11 |     await page.keyboard.press('Enter')
  12 | // vamos a indicar que espere con expect
> 13 |     await expect(page.locator('ol.ui-search-layout')).toBeVisible()
     |                                                       ^ Error: expect(locator).toBeVisible() failed
  14 | // await page.pause()
  15 |     const titles= await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts()
  16 |     console.log('Total de resultados encontrados:', titles.length);
  17 |     for (const title of titles) {
  18 |     console.log('Título:', title);
  19 |     }
  20 | });
  21 | 
  22 | test('get started link', async ({ page }) => {
  23 |     // Expects page to have a heading with the name of Installation.
  24 |     await expect(page.getByRole('heading', { name: 'Installation' })
  25 | ).toBeVisible();
  26 | });
  27 |     
  28 | 
  29 | test('MercadoLibre', async ({ page }) => {
  30 |     await page.goto('https://mercadolibre.com.pe/');
  31 |     await page.locator('input[id=\'cb1-edit\']').fill('Iphone');
  32 |     await page.keyboard.press('Enter');
  33 |     await expect(page.locator('ol.ui-search-layout')).toBeVisible();
  34 |     await page.pause()
  35 |     const titles = await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts();
  36 | });
  37 | 
  38 | test('MercadoLibre1', async ({ page }) => {
  39 |     await page.goto('https://mercadolibre.com.pe/');
  40 |     await page.locator('input[id=\'cb1-edit\']').fill('Iphone');
  41 |     await page.keyboard.press('Enter');
  42 |     await expect(page.locator('ol.ui-search-layout')).toBeVisible();
  43 |     await page.pause()
  44 |     const titles = await page.locator('ol.ui-search-layout li.ui-search-layout__item h3').allInnerTexts();
  45 |     console.log('Total de resultados encontrados:', titles.length);
  46 |     for (const title of titles) {
  47 |         console.log('Título:', title);
  48 |     }
  49 | });
  50 | 
```