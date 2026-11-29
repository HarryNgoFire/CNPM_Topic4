# Bảng truy vết Sequence – Class – Code (MoveFlow UML v3)

Đối chiếu tự động với repo `HarryNgoFire/CNPM_Topic4`, nhánh `main` commit `6b3870f`. Tổng 177 message gửi tới lớp; 177 tìm thấy trong code, 0 không tìm thấy.

**Phạm vi kiểm tra:** khớp *tên* lớp/phương thức và vị trí định nghĩa (hoặc call-site Prisma) trong mã nguồn. Không kiểm tra kiểu tham số, không chạy hệ thống hay bộ test. Lời gọi Prisma ghi vị trí gọi đầu tiên trong file của lớp gọi. Hệ thống ngoài (SMTP, OSRM, Nominatim) là mức trừu tượng hóa HTTP/SMTP.

| Sequence | Dòng .puml | Message | Lớp.phương thức | File:dòng code | Kết quả |
|---|---|---|---|---|---|
| SD01 | 23 | register(dto) | AuthController.register | apps/api/src/modules/auth/auth.controller.ts:15 | Khớp (định nghĩa trong code) |
| SD01 | 24 | register(input) | AuthService.register | apps/api/src/modules/auth/auth.service.ts:55 | Khớp (định nghĩa trong code) |
| SD01 | 30 | normaliseEmail(email) | AuthService.normaliseEmail | apps/api/src/modules/auth/auth.service.ts:19 | Khớp (định nghĩa trong code) |
| SD01 | 31 | user.create({email, name, passwordHash: bcrypt, role: SENDER}) | PrismaService.user.create | apps/api/src/modules/auth/auth.service.ts:60 | Khớp (call-site trong code) |
| SD01 | 39 | createAndSendCode(user) | AuthService.createAndSendCode | apps/api/src/modules/auth/auth.service.ts:33 | Khớp (định nghĩa trong code) |
| SD01 | 41 | emailVerificationCode.updateMany({userId, consumedAt: null}, {consumedAt: now}) | PrismaService.emailVerificationCode.updateMany | apps/api/src/modules/auth/auth.service.ts:36 | Khớp (call-site trong code) |
| SD01 | 42 | otpHash(email, code) | AuthService.otpHash | apps/api/src/modules/auth/auth.service.ts:28 | Khớp (định nghĩa trong code) |
| SD01 | 43 | emailVerificationCode.create({codeHash, expiresAt: now + 10 phút}) | PrismaService.emailVerificationCode.create | apps/api/src/modules/auth/auth.service.ts:40 | Khớp (call-site trong code) |
| SD01 | 44 | sendVerificationCode(to, name, code) | EmailDeliveryService.sendVerificationCode | apps/api/src/modules/auth/email-delivery.service.ts:16 | Khớp (định nghĩa trong code) |
| SD01 | 45 | sendMail(message) | SmtpTransport.sendMail | apps/api/src/modules/auth/email-delivery.service.ts:34 | Trừu tượng hóa (nodemailer transporter) |
| SD01 | 50 | emailVerificationCode.delete({id}) | PrismaService.emailVerificationCode.delete | apps/api/src/modules/auth/auth.service.ts:50 | Khớp (call-site trong code) |
| SD01 | 51 | user.delete({id}) | PrismaService.user.delete | apps/api/src/modules/auth/auth.service.ts:80 | Khớp (call-site trong code) |
| SD01 | 73 | resend(dto) | AuthController.resend | apps/api/src/modules/auth/auth.controller.ts:25 | Khớp (định nghĩa trong code) |
| SD01 | 74 | resendVerification(email) | AuthService.resendVerification | apps/api/src/modules/auth/auth.service.ts:143 | Khớp (định nghĩa trong code) |
| SD01 | 75 | normaliseEmail(email) | AuthService.normaliseEmail | apps/api/src/modules/auth/auth.service.ts:19 | Khớp (định nghĩa trong code) |
| SD01 | 76 | user.findUnique({email}) | PrismaService.user.findUnique | apps/api/src/modules/auth/auth.service.ts:117 | Khớp (call-site trong code) |
| SD01 | 80 | emailVerificationCode.findFirst({userId, consumedAt: null}, mới nhất) | PrismaService.emailVerificationCode.findFirst | apps/api/src/modules/auth/auth.service.ts:120 | Khớp (call-site trong code) |
| SD01 | 84 | createAndSendCode(user) | AuthService.createAndSendCode | apps/api/src/modules/auth/auth.service.ts:33 | Khớp (định nghĩa trong code) |
| SD01 | 87 | emailVerificationCode.delete({id}) | PrismaService.emailVerificationCode.delete | apps/api/src/modules/auth/auth.service.ts:50 | Khớp (call-site trong code) |
| SD01 | 105 | verifyEmail(dto) | AuthController.verifyEmail | apps/api/src/modules/auth/auth.controller.ts:20 | Khớp (định nghĩa trong code) |
| SD01 | 106 | verifyEmail(email, code) | AuthService.verifyEmail | apps/api/src/modules/auth/auth.service.ts:115 | Khớp (định nghĩa trong code) |
| SD01 | 107 | normaliseEmail(email) | AuthService.normaliseEmail | apps/api/src/modules/auth/auth.service.ts:19 | Khớp (định nghĩa trong code) |
| SD01 | 108 | user.findUnique({email}) | PrismaService.user.findUnique | apps/api/src/modules/auth/auth.service.ts:117 | Khớp (call-site trong code) |
| SD01 | 114 | emailVerificationCode.findFirst({userId, consumedAt: null}, mới nhất) | PrismaService.emailVerificationCode.findFirst | apps/api/src/modules/auth/auth.service.ts:120 | Khớp (call-site trong code) |
| SD01 | 124 | otpHash(email, code) | AuthService.otpHash | apps/api/src/modules/auth/auth.service.ts:28 | Khớp (định nghĩa trong code) |
| SD01 | 127 | emailVerificationCode.update({id}, {attempts + 1}) | PrismaService.emailVerificationCode.update | apps/api/src/modules/auth/auth.service.ts:132 | Khớp (call-site trong code) |
| SD01 | 132 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/auth/auth.service.ts:135 | Khớp (call-site trong code) |
| SD01 | 134 | tx.emailVerificationCode.update({id}, {consumedAt: now}) | PrismaService.emailVerificationCode.update | apps/api/src/modules/auth/auth.service.ts:136 | Khớp (call-site trong code) |
| SD01 | 135 | tx.emailVerificationCode.updateMany({userId, consumedAt: null}, {consumedAt: now}) | PrismaService.emailVerificationCode.updateMany | apps/api/src/modules/auth/auth.service.ts:137 | Khớp (call-site trong code) |
| SD01 | 136 | tx.user.update({id}, {emailVerified: true}) | PrismaService.user.update | apps/api/src/modules/auth/auth.service.ts:138 | Khớp (call-site trong code) |
| SD01 | 153 | login(dto) | AuthController.login | apps/api/src/modules/auth/auth.controller.ts:30 | Khớp (định nghĩa trong code) |
| SD01 | 154 | login(input) | AuthService.login | apps/api/src/modules/auth/auth.service.ts:157 | Khớp (định nghĩa trong code) |
| SD01 | 155 | normaliseEmail(email) | AuthService.normaliseEmail | apps/api/src/modules/auth/auth.service.ts:19 | Khớp (định nghĩa trong code) |
| SD01 | 156 | user.findUnique({email}) | PrismaService.user.findUnique | apps/api/src/modules/auth/auth.service.ts:117 | Khớp (call-site trong code) |
| SD01 | 168 | tokenHash(refreshToken) | AuthService.tokenHash | apps/api/src/modules/auth/auth.service.ts:18 | Khớp (định nghĩa trong code) |
| SD01 | 169 | refreshSession.create({userId, tokenHash, expiresAt: now + 7 ngày}) | PrismaService.refreshSession.create | apps/api/src/modules/auth/auth.service.ts:164 | Khớp (call-site trong code) |
| SD02 | 27 | search(query) | GeocodingController.search | apps/api/src/modules/geocoding/geocoding.controller.ts:17 | Khớp (định nghĩa trong code) |
| SD02 | 27 | reverse(query) | GeocodingController.reverse | apps/api/src/modules/geocoding/geocoding.controller.ts:22 | Khớp (định nghĩa trong code) |
| SD02 | 28 | search(q, limit = 5) | GeocodingService.search | apps/api/src/modules/geocoding/geocoding.service.ts:195 | Khớp (định nghĩa trong code) |
| SD02 | 28 | reverse(lat, lng) | GeocodingService.reverse | apps/api/src/modules/geocoding/geocoding.service.ts:306 | Khớp (định nghĩa trong code) |
| SD02 | 29 | search(q) | NominatimApi.search | apps/api/src/modules/geocoding/geocoding.service.ts:225 | Trừu tượng hóa (HTTP Nominatim /search) |
| SD02 | 29 | reverse(lat, lng) | NominatimApi.reverse | apps/api/src/modules/geocoding/geocoding.service.ts:225 | Trừu tượng hóa (HTTP Nominatim /reverse) |
| SD02 | 46 | quote(dto) | PricingController.quote | apps/api/src/modules/pricing/pricing.controller.ts:19 | Khớp (định nghĩa trong code) |
| SD02 | 47 | quote(input) | PricingService.quote | apps/api/src/modules/pricing/pricing.service.ts:65 | Khớp (định nghĩa trong code) |
| SD02 | 48 | pricingRule.findFirst({active, effectiveFrom ≤ now}, version giảm dần) | PrismaService.pricingRule.findFirst | apps/api/src/modules/pricing/pricing.service.ts:66 | Khớp (call-site trong code) |
| SD02 | 54 | getRoute([A, B]) | RoutingService.getRoute | apps/api/src/modules/pricing/routing.service.ts:52 | Khớp (định nghĩa trong code) |
| SD02 | 55 | fetchWithRetry(endpoint, cacheKey) | RoutingService.fetchWithRetry | apps/api/src/modules/pricing/routing.service.ts:119 | Khớp (định nghĩa trong code) |
| SD02 | 56 | route(coordinates) | OsrmApi.route | apps/api/src/modules/pricing/routing.service.ts:133 | Trừu tượng hóa (HTTP GET OSRM /route/v1/driving) |
| SD02 | 65 | cacheRoute(key, result) | RoutingService.cacheRoute | apps/api/src/modules/pricing/routing.service.ts:225 | Khớp (định nghĩa trong code) |
| SD02 | 67 | calculateFee(rule, km, kg, serviceType) | PricingService.calculateFee | apps/api/src/modules/pricing/pricing.service.ts:13 | Khớp (định nghĩa trong code) |
| SD02 | 79 | create(dto, actor) | ShipmentsController.create | apps/api/src/modules/shipments/shipments.controller.ts:26 | Khớp (định nghĩa trong code) |
| SD02 | 80 | create(input, actor) | ShipmentsService.create | apps/api/src/modules/shipments/shipments.service.ts:88 | Khớp (định nghĩa trong code) |
| SD02 | 81 | quote(input) | PricingService.quote | apps/api/src/modules/pricing/pricing.service.ts:65 | Khớp (định nghĩa trong code) |
| SD02 | 91 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/shipments/shipments.service.ts:94 | Khớp (call-site trong code) |
| SD02 | 93 | address(tx, pickupAddress) | ShipmentsService.address | apps/api/src/modules/shipments/shipments.service.ts:83 | Khớp (định nghĩa trong code) |
| SD02 | 94 | tx.$executeRaw(INSERT Address … ST_MakePoint 4326) | PrismaService.$executeRaw | apps/api/src/modules/shipments/shipments.service.ts:85 | Khớp (call-site trong code) |
| SD02 | 95 | address(tx, dropoffAddress) | ShipmentsService.address | apps/api/src/modules/shipments/shipments.service.ts:83 | Khớp (định nghĩa trong code) |
| SD02 | 96 | tx.$executeRaw(INSERT Address … ST_MakePoint 4326) | PrismaService.$executeRaw | apps/api/src/modules/shipments/shipments.service.ts:85 | Khớp (call-site trong code) |
| SD02 | 97 | tx.shipment.create({trackingCode 16 hex, RECEIVED, | PrismaService.shipment.create | apps/api/src/modules/shipments/shipments.service.ts:97 | Khớp (call-site trong code) |
| SD02 | 98 | tx.shipmentStatusHistory.create({null → RECEIVED}) | PrismaService.shipmentStatusHistory.create | apps/api/src/modules/shipments/shipments.service.ts:112 | Khớp (call-site trong code) |
| SD02 | 99 | record(tx, shipment, null, RECEIVED) | WebhooksService.record | apps/api/src/modules/webhooks/webhooks.service.ts:40 | Khớp (định nghĩa trong code) |
| SD02 | 100 | tx.webhookEvent.create({payload}) | PrismaService.webhookEvent.create | apps/api/src/modules/webhooks/webhooks.service.ts:58 | Khớp (call-site trong code) |
| SD02 | 101 | tx.webhookSubscription.findMany({active: true}) | PrismaService.webhookSubscription.findMany | apps/api/src/modules/webhooks/webhooks.service.ts:66 | Khớp (call-site trong code) |
| SD02 | 102 | tx.webhookDelivery.createMany(mỗi subscription) | PrismaService.webhookDelivery.createMany | apps/api/src/modules/webhooks/webhooks.service.ts:71 | Khớp (call-site trong code) |
| SD02 | 124 | assign(shipmentId) | DispatchService.assign | apps/api/src/modules/dispatch/dispatch.service.ts:38 | Khớp (định nghĩa trong code) |
| SD03 | 22 | queue() | DispatchController.queue | apps/api/src/modules/dispatch/dispatch.controller.ts:35 | Khớp (định nghĩa trong code) |
| SD03 | 23 | queue() | DispatchService.queue | apps/api/src/modules/dispatch/dispatch.service.ts:313 | Khớp (định nghĩa trong code) |
| SD03 | 24 | shipment.findMany({RECEIVED, không có lời mời PENDING / ACCEPTED}) | PrismaService.shipment.findMany | apps/api/src/modules/dispatch/dispatch.service.ts:314 | Khớp (call-site trong code) |
| SD03 | 30 | drivers() | DispatchController.drivers | apps/api/src/modules/dispatch/dispatch.controller.ts:38 | Khớp (định nghĩa trong code) |
| SD03 | 31 | drivers() | DispatchService.drivers | apps/api/src/modules/dispatch/dispatch.service.ts:328 | Khớp (định nghĩa trong code) |
| SD03 | 32 | driver.findMany(kèm user, trạng thái, vị trí) | PrismaService.driver.findMany | apps/api/src/modules/dispatch/dispatch.service.ts:329 | Khớp (call-site trong code) |
| SD03 | 42 | assign(id, dto) | DispatchController.assign | apps/api/src/modules/dispatch/dispatch.controller.ts:22 | Khớp (định nghĩa trong code) |
| SD03 | 43 | assign(shipmentId, preferredDriverId?) | DispatchService.assign | apps/api/src/modules/dispatch/dispatch.service.ts:38 | Khớp (định nghĩa trong code) |
| SD03 | 44 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/dispatch/dispatch.service.ts:40 | Khớp (call-site trong code) |
| SD03 | 46 | tx.$queryRaw(SELECT Shipment FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 47 | tx.shipment.findUnique({id}) | PrismaService.shipment.findUnique | apps/api/src/modules/dispatch/dispatch.service.ts:42 | Khớp (call-site trong code) |
| SD03 | 53 | tx.driverAssignment.findFirst({shipmentId, PENDING \| ACCEPTED}) | PrismaService.driverAssignment.findFirst | apps/api/src/modules/dispatch/dispatch.service.ts:50 | Khớp (call-site trong code) |
| SD03 | 57 | tx.driverAssignment.findMany({shipmentId}) — các lượt đã mời | PrismaService.driverAssignment.findMany | apps/api/src/modules/dispatch/dispatch.service.ts:54 | Khớp (call-site trong code) |
| SD03 | 62 | tx.$queryRaw(AVAILABLE, user active, vị trí ≤ 300 giây, | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 64 | tx.$queryRaw(d.id = driverId, AVAILABLE, user active, | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 69 | tx.driverAssignment.create({PENDING, expiresAt: now + 300 giây}) | PrismaService.driverAssignment.create | apps/api/src/modules/dispatch/dispatch.service.ts:93 | Khớp (call-site trong code) |
| SD03 | 87 | tasks(actor) | DriversController.tasks | apps/api/src/modules/drivers/drivers.controller.ts:12 | Khớp (định nghĩa trong code) |
| SD03 | 88 | tasks(actor) | DispatchService.tasks | apps/api/src/modules/dispatch/dispatch.service.ts:197 | Khớp (định nghĩa trong code) |
| SD03 | 89 | driverFor(actor) | DispatchService.driverFor | apps/api/src/modules/dispatch/dispatch.service.ts:190 | Khớp (định nghĩa trong code) |
| SD03 | 90 | driver.findUnique({userId}) | PrismaService.driver.findUnique | apps/api/src/modules/dispatch/dispatch.service.ts:191 | Khớp (call-site trong code) |
| SD03 | 91 | driverAssignment.findMany({driverId, PENDING \| ACCEPTED}, | PrismaService.driverAssignment.findMany | apps/api/src/modules/dispatch/dispatch.service.ts:199 | Khớp (call-site trong code) |
| SD03 | 102 | respond(id, dto, actor) | DispatchController.respond | apps/api/src/modules/dispatch/dispatch.controller.ts:28 | Khớp (định nghĩa trong code) |
| SD03 | 103 | respond(id, action, actor) | DispatchService.respond | apps/api/src/modules/dispatch/dispatch.service.ts:112 | Khớp (định nghĩa trong code) |
| SD03 | 104 | driverAssignment.findUnique({id}) | PrismaService.driverAssignment.findUnique | apps/api/src/modules/dispatch/dispatch.service.ts:113 | Khớp (call-site trong code) |
| SD03 | 108 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/dispatch/dispatch.service.ts:40 | Khớp (call-site trong code) |
| SD03 | 110 | tx.$queryRaw(SELECT Shipment FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 111 | tx.driverAssignment.findUniqueOrThrow({id}, include driver) | PrismaService.driverAssignment.findUniqueOrThrow | apps/api/src/modules/dispatch/dispatch.service.ts:119 | Khớp (call-site trong code) |
| SD03 | 119 | tx.driverAssignment.update({id}, {EXPIRED}) | PrismaService.driverAssignment.update | apps/api/src/modules/dispatch/dispatch.service.ts:131 | Khớp (call-site trong code) |
| SD03 | 121 | tx.$queryRaw(SELECT Driver FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 122 | tx.driver.findUniqueOrThrow({id}) | PrismaService.driver.findUniqueOrThrow | apps/api/src/modules/dispatch/dispatch.service.ts:139 | Khớp (call-site trong code) |
| SD03 | 123 | tx.shipment.findUniqueOrThrow({id}) | PrismaService.shipment.findUniqueOrThrow | apps/api/src/modules/dispatch/dispatch.service.ts:145 | Khớp (call-site trong code) |
| SD03 | 127 | tx.driver.update({id}, {BUSY}) | PrismaService.driver.update | apps/api/src/modules/dispatch/dispatch.service.ts:153 | Khớp (call-site trong code) |
| SD03 | 128 | tx.shipment.update({id}, {EN_ROUTE_PICKUP}) | PrismaService.shipment.update | apps/api/src/modules/dispatch/dispatch.service.ts:158 | Khớp (call-site trong code) |
| SD03 | 129 | tx.shipmentStatusHistory.create({RECEIVED → EN_ROUTE_PICKUP}) | PrismaService.shipmentStatusHistory.create | apps/api/src/modules/dispatch/dispatch.service.ts:163 | Khớp (call-site trong code) |
| SD03 | 130 | record(tx, shipment, RECEIVED, EN_ROUTE_PICKUP) | WebhooksService.record | apps/api/src/modules/webhooks/webhooks.service.ts:40 | Khớp (định nghĩa trong code) |
| SD03 | 131 | tx.driverAssignment.update({id}, {ACCEPTED}) | PrismaService.driverAssignment.update | apps/api/src/modules/dispatch/dispatch.service.ts:131 | Khớp (call-site trong code) |
| SD03 | 134 | tx.$queryRaw(SELECT Driver FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 135 | tx.driverAssignment.update({id}, {REJECTED}) | PrismaService.driverAssignment.update | apps/api/src/modules/dispatch/dispatch.service.ts:131 | Khớp (call-site trong code) |
| SD03 | 140 | assign(shipmentId) | DispatchService.assign | apps/api/src/modules/dispatch/dispatch.service.ts:38 | Khớp (định nghĩa trong code) |
| SD03 | 155 | tick() | DispatchService.tick | apps/api/src/modules/dispatch/dispatch.service.ts:366 | Khớp (định nghĩa trong code) |
| SD03 | 159 | driverAssignment.findMany({PENDING, expiresAt ≤ now}, take 100) | PrismaService.driverAssignment.findMany | apps/api/src/modules/dispatch/dispatch.service.ts:199 | Khớp (call-site trong code) |
| SD03 | 161 | expireOne(id) | DispatchService.expireOne | apps/api/src/modules/dispatch/dispatch.service.ts:351 | Khớp (định nghĩa trong code) |
| SD03 | 162 | driverAssignment.findUnique({id}) | PrismaService.driverAssignment.findUnique | apps/api/src/modules/dispatch/dispatch.service.ts:113 | Khớp (call-site trong code) |
| SD03 | 163 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/dispatch/dispatch.service.ts:40 | Khớp (call-site trong code) |
| SD03 | 164 | tx.$queryRaw(SELECT Shipment FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 165 | tx.driverAssignment.updateMany({id, PENDING, expiresAt ≤ now}, {EXPIRED}) | PrismaService.driverAssignment.updateMany | apps/api/src/modules/dispatch/dispatch.service.ts:358 | Khớp (call-site trong code) |
| SD03 | 167 | assign(shipmentId) | DispatchService.assign | apps/api/src/modules/dispatch/dispatch.service.ts:38 | Khớp (định nghĩa trong code) |
| SD03 | 170 | $queryRaw(≤ 100 đơn RECEIVED không có lời mời hoạt động, | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD03 | 172 | assign(shipmentId) | DispatchService.assign | apps/api/src/modules/dispatch/dispatch.service.ts:38 | Khớp (định nghĩa trong code) |
| SD04 | 22 | location(actor, dto) | DriversController.location | apps/api/src/modules/drivers/drivers.controller.ts:15 | Khớp (định nghĩa trong code) |
| SD04 | 23 | location(actor, input) | DispatchService.location | apps/api/src/modules/dispatch/dispatch.service.ts:208 | Khớp (định nghĩa trong code) |
| SD04 | 24 | driverFor(actor) | DispatchService.driverFor | apps/api/src/modules/dispatch/dispatch.service.ts:190 | Khớp (định nghĩa trong code) |
| SD04 | 25 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/dispatch/dispatch.service.ts:40 | Khớp (call-site trong code) |
| SD04 | 27 | tx.$queryRaw(SELECT Driver FOR UPDATE, mẫu trước) | PrismaService.$queryRaw | apps/api/src/modules/dispatch/dispatch.service.ts:41 | Khớp (call-site trong code) |
| SD04 | 28 | evaluateDriverGps(input) | GeoUtils.evaluateDriverGps | apps/api/src/common/geo.ts:77 | Khớp (định nghĩa trong code) |
| SD04 | 34 | tx.$executeRaw(UPDATE Driver SET currentLocation, | PrismaService.$executeRaw | apps/api/src/modules/dispatch/dispatch.service.ts:278 | Khớp (call-site trong code) |
| SD04 | 46 | navigation(id, actor) | ShipmentsController.navigation | apps/api/src/modules/shipments/shipments.controller.ts:54 | Khớp (định nghĩa trong code) |
| SD04 | 47 | navigation(id, actor) | ShipmentsService.navigation | apps/api/src/modules/shipments/shipments.service.ts:464 | Khớp (định nghĩa trong code) |
| SD04 | 48 | shipment.findUnique({id}) | PrismaService.shipment.findUnique | apps/api/src/modules/shipments/shipments.service.ts:147 | Khớp (call-site trong code) |
| SD04 | 49 | driverAssignment.findFirst({shipmentId, tài xế, trạng thái hợp lệ}) | PrismaService.driverAssignment.findFirst | apps/api/src/modules/shipments/shipments.service.ts:160 | Khớp (call-site trong code) |
| SD04 | 55 | $queryRaw(tọa độ điểm đến theo phase + vị trí tài xế) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD04 | 57 | getRoute([vị trí hiện tại, điểm đến]) | RoutingService.getRoute | apps/api/src/modules/pricing/routing.service.ts:52 | Khớp (định nghĩa trong code) |
| SD04 | 58 | route(coordinates) | OsrmApi.route | apps/api/src/modules/pricing/routing.service.ts:133 | Trừu tượng hóa (HTTP GET OSRM /route/v1/driving) |
| SD04 | 67 | evaluateGeofenceArrival(input) | GeoUtils.evaluateGeofenceArrival | apps/api/src/common/geo.ts:191 | Khớp (định nghĩa trong code) |
| SD04 | 77 | transition(id, dto, actor) | ShipmentsController.transition | apps/api/src/modules/shipments/shipments.controller.ts:71 | Khớp (định nghĩa trong code) |
| SD04 | 78 | transition(id, input, actor) | ShipmentsService.transition | apps/api/src/modules/shipments/shipments.service.ts:224 | Khớp (định nghĩa trong code) |
| SD04 | 80 | $transaction(fn) | PrismaService.$transaction | apps/api/src/modules/shipments/shipments.service.ts:94 | Khớp (call-site trong code) |
| SD04 | 82 | tx.$queryRaw(SELECT Shipment FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD04 | 83 | tx.shipment.findUnique({id}) | PrismaService.shipment.findUnique | apps/api/src/modules/shipments/shipments.service.ts:240 | Khớp (call-site trong code) |
| SD04 | 87 | tx.driverAssignment.findFirst({shipmentId, PENDING \| ACCEPTED}, include driver) | PrismaService.driverAssignment.findFirst | apps/api/src/modules/shipments/shipments.service.ts:248 | Khớp (call-site trong code) |
| SD04 | 88 | canTransition(current, toStatus) | ShipmentsService.canTransition | apps/api/src/modules/shipments/shipments.service.ts:72 | Khớp (định nghĩa trong code) |
| SD04 | 93 | tx.$queryRaw(vị trí, accuracy, capturedAt của Driver) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD04 | 94 | tx.$queryRaw(tọa độ điểm đích) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD04 | 95 | evaluateGeofenceArrival(input) | GeoUtils.evaluateGeofenceArrival | apps/api/src/common/geo.ts:191 | Khớp (định nghĩa trong code) |
| SD04 | 100 | tx.shipment.update({id}, {status, reason?}) | PrismaService.shipment.update | apps/api/src/modules/shipments/shipments.service.ts:415 | Khớp (call-site trong code) |
| SD04 | 101 | tx.shipmentStatusHistory.create({from → to, changedBy, reason?}) | PrismaService.shipmentStatusHistory.create | apps/api/src/modules/shipments/shipments.service.ts:112 | Khớp (call-site trong code) |
| SD04 | 102 | record(tx, shipment, from, to) | WebhooksService.record | apps/api/src/modules/webhooks/webhooks.service.ts:40 | Khớp (định nghĩa trong code) |
| SD04 | 104 | tx.driverAssignment.update({id}, {COMPLETED}) | PrismaService.driverAssignment.update | apps/api/src/modules/shipments/shipments.service.ts:448 | Khớp (call-site trong code) |
| SD04 | 105 | tx.$queryRaw(SELECT Driver FOR UPDATE) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD04 | 106 | tx.driver.update({id}, {AVAILABLE}) | PrismaService.driver.update | apps/api/src/modules/shipments/shipments.service.ts:453 | Khớp (call-site trong code) |
| SD04 | 127 | transition(id, dto, actor) | ShipmentsController.transition | apps/api/src/modules/shipments/shipments.controller.ts:71 | Khớp (định nghĩa trong code) |
| SD04 | 128 | transition(id, input, actor) | ShipmentsService.transition | apps/api/src/modules/shipments/shipments.service.ts:224 | Khớp (định nghĩa trong code) |
| SD04 | 142 | transition(id, dto, actor) | ShipmentsController.transition | apps/api/src/modules/shipments/shipments.controller.ts:71 | Khớp (định nghĩa trong code) |
| SD04 | 143 | transition(id, input, actor) | ShipmentsService.transition | apps/api/src/modules/shipments/shipments.service.ts:224 | Khớp (định nghĩa trong code) |
| SD04 | 145 | evaluateGeofenceArrival(input) | GeoUtils.evaluateGeofenceArrival | apps/api/src/common/geo.ts:191 | Khớp (định nghĩa trong code) |
| SD04 | 153 | tx.shipment.update({id}, {ARRIVED_DROPOFF}) | PrismaService.shipment.update | apps/api/src/modules/shipments/shipments.service.ts:415 | Khớp (call-site trong code) |
| SD04 | 154 | tx.shipmentStatusHistory.create({OUT_FOR_DELIVERY → ARRIVED_DROPOFF}) | PrismaService.shipmentStatusHistory.create | apps/api/src/modules/shipments/shipments.service.ts:112 | Khớp (call-site trong code) |
| SD04 | 155 | record(tx, shipment, OUT_FOR_DELIVERY, ARRIVED_DROPOFF) | WebhooksService.record | apps/api/src/modules/webhooks/webhooks.service.ts:40 | Khớp (định nghĩa trong code) |
| SD04 | 166 | transition(id, dto, actor) | ShipmentsController.transition | apps/api/src/modules/shipments/shipments.controller.ts:71 | Khớp (định nghĩa trong code) |
| SD04 | 167 | transition(id, input, actor) | ShipmentsService.transition | apps/api/src/modules/shipments/shipments.service.ts:224 | Khớp (định nghĩa trong code) |
| SD04 | 172 | transition(id, dto, actor) | ShipmentsController.transition | apps/api/src/modules/shipments/shipments.controller.ts:71 | Khớp (định nghĩa trong code) |
| SD04 | 173 | transition(id, input, actor) | ShipmentsService.transition | apps/api/src/modules/shipments/shipments.service.ts:224 | Khớp (định nghĩa trong code) |
| SD05 | 24 | canActivate(ctx) | SecurityGuard.canActivate | apps/api/src/common/security.ts:32 | Khớp (định nghĩa trong code) |
| SD05 | 26 | tracking(code) | TrackingController.tracking | apps/api/src/modules/tracking/tracking.controller.ts:13 | Khớp (định nghĩa trong code) |
| SD05 | 31 | tracking(code) | ShipmentsService.tracking | apps/api/src/modules/shipments/shipments.service.ts:206 | Khớp (định nghĩa trong code) |
| SD05 | 32 | shipment.findUnique({trackingCode}, | PrismaService.shipment.findUnique | apps/api/src/modules/shipments/shipments.service.ts:147 | Khớp (call-site trong code) |
| SD05 | 50 | canActivate(ctx) | SecurityGuard.canActivate | apps/api/src/common/security.ts:32 | Khớp (định nghĩa trong code) |
| SD05 | 51 | user.findUnique({id: sub}) | PrismaService.user.findUnique | apps/api/src/common/security.ts:51 | Khớp (call-site trong code) |
| SD05 | 62 | get(id, actor) | ShipmentsController.get | apps/api/src/modules/shipments/shipments.controller.ts:46 | Khớp (định nghĩa trong code) |
| SD05 | 63 | get(id, actor) | ShipmentsService.get | apps/api/src/modules/shipments/shipments.service.ts:146 | Khớp (định nghĩa trong code) |
| SD05 | 64 | shipment.findUnique({id}, include parcel, pickup, dropoff, history) | PrismaService.shipment.findUnique | apps/api/src/modules/shipments/shipments.service.ts:147 | Khớp (call-site trong code) |
| SD05 | 74 | driverAssignment.findFirst({shipmentId, driver.userId, | PrismaService.driverAssignment.findFirst | apps/api/src/modules/shipments/shipments.service.ts:160 | Khớp (call-site trong code) |
| SD05 | 80 | $queryRaw(tọa độ A, B) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD05 | 87 | $queryRaw(tọa độ A, B) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
| SD05 | 98 | canActivate(ctx) | SecurityGuard.canActivate | apps/api/src/common/security.ts:32 | Khớp (định nghĩa trong code) |
| SD05 | 99 | user.findUnique({id: sub}) | PrismaService.user.findUnique | apps/api/src/common/security.ts:51 | Khớp (call-site trong code) |
| SD05 | 106 | live(id, actor) | ShipmentsController.live | apps/api/src/modules/shipments/shipments.controller.ts:62 | Khớp (định nghĩa trong code) |
| SD05 | 107 | live(id, actor) | ShipmentsService.live | apps/api/src/modules/shipments/shipments.service.ts:650 | Khớp (định nghĩa trong code) |
| SD05 | 108 | shipment.findUnique({id}) | PrismaService.shipment.findUnique | apps/api/src/modules/shipments/shipments.service.ts:147 | Khớp (call-site trong code) |
| SD05 | 110 | driverAssignment.findFirst({shipmentId, tài xế, trạng thái cho phép}) | PrismaService.driverAssignment.findFirst | apps/api/src/modules/shipments/shipments.service.ts:160 | Khớp (call-site trong code) |
| SD05 | 122 | driverAssignment.findFirst({shipmentId, PENDING \| ACCEPTED}) | PrismaService.driverAssignment.findFirst | apps/api/src/modules/shipments/shipments.service.ts:160 | Khớp (call-site trong code) |
| SD05 | 123 | $queryRaw(vị trí, accuracy, capturedAt của tài xế) | PrismaService.$queryRaw | apps/api/src/modules/shipments/shipments.service.ts:172 | Khớp (call-site trong code) |
