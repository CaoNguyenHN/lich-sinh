// Bảng Can Chi
        const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];
        const CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];

        function getCanChi(year) {
            return `${CAN[year % 10]} ${CHI[year % 12]}`;
        }

        // Nội dung khối hướng dẫn chuẩn bị sức khỏe & canh ngày rụng trứng dùng chung cho cả 3 Tab
        const SECRET_GUIDE_HTML = `
            <div class="secret-guide-header">
                <div class="secret-guide-icon">🌟</div>
                <div>
                    <div class="secret-guide-title">Bí Quyết Tăng Tỷ Lệ Thành Công Cao Nhất</div>
                    <div class="secret-guide-subtitle">Kết hợp đồng bộ sức khỏe vợ chồng & đúng thời điểm vàng để tối ưu tỷ lệ như ý</div>
                </div>
            </div>
            <div class="secret-guide-grid">
                <div class="secret-guide-item">
                    <strong>🚭 1. Người chồng kiêng tuyệt đối chất kích thích:</strong><br>
                    Trước thời điểm thụ thai ít nhất 2–3 tháng, người chồng <strong>tuyệt đối không uống rượu bia, không hút thuốc lá</strong> và tránh xa các chất độc hại làm suy giảm chất lượng tinh trùng.
                </div>
                <div class="secret-guide-item">
                    <strong>🥗 2. Bồi bổ tăng cường sức khỏe toàn diện:</strong><br>
                    Chồng nên tăng cường thực phẩm giàu kẽm (hàu, hải sản, thịt bò, hạt bí), vitamin E, C; ngủ đủ giấc, giữ tinh thần thoải mái và tập thể dục điều độ.
                </div>
                <div class="secret-guide-item highlight-full">
                    <strong>🎯 3. Quan hệ đúng thời điểm rụng trứng (Yếu tố quyết định):</strong><br>
                    Sử dụng <strong>que thử rụng trứng</strong> hoặc <strong>siêu âm canh noãn</strong> để xác định chính xác ngày trứng rụng trong tháng âm lịch đã chọn. Quan hệ đúng ngày rụng trứng kết hợp sức khỏe tốt của cả hai vợ chồng giúp nâng tỷ lệ thành công lên mức cao nhất.
                </div>
            </div>
        `;

        // ============================================================================
        // LÕI CHUYỂN ĐỔI ÂM - DƯƠNG LỊCH VIỆT NAM CHUẨN XÁC (UTC+7 - HỒ NGỌC ĐỨC)
        // ============================================================================
        const PI = Math.PI;

        function INT(d) {
            return Math.floor(d);
        }

        function jdFromDate(dd, mm, yy) {
            const a = INT((14 - mm) / 12);
            const y = yy + 4800 - a;
            const m = mm + 12 * a - 3;
            let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
            if (jd < 2299161) {
                jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
            }
            return jd;
        }

        function jdToDate(jd) {
            let a, b, c;
            if (jd > 2299160) {
                a = jd + 32044;
                b = INT((4 * a + 3) / 146097);
                c = a - INT((b * 146097) / 4);
            } else {
                b = 0;
                c = jd + 32082;
            }
            const d = INT((4 * c + 3) / 1461);
            const e = c - INT((1461 * d) / 4);
            const m = INT((5 * e + 2) / 153);
            const day = e - INT((153 * m + 2) / 5) + 1;
            const month = m + 3 - 12 * INT(m / 10);
            const year = b * 100 + d - 4800 + INT(m / 10);
            return [day, month, year];
        }

        function NewMoon(k) {
            const T = k / 1236.85;
            const T2 = T * T;
            const T3 = T2 * T;
            const dr = PI / 180;
            let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
            Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
            const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
            const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
            const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
            let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
            C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
            C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
            C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
            C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
            C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
            C1 += 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
            const deltat = (T < -11)
                ? (0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3)
                : (-0.000278 + 0.000265 * T + 0.000262 * T2);
            return Jd1 + C1 - deltat;
        }

        function SunLongitude(jdn) {
            const T = (jdn - 2451545.0) / 36525;
            const T2 = T * T;
            const dr = PI / 180;
            const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
            const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
            let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
            DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
            let L = (L0 + DL) * dr;
            L -= PI * 2 * INT(L / (PI * 2));
            return L;
        }

        function getSunLongitude(dayNumber, timeZone) {
            return INT((SunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 6);
        }

        function getNewMoonDay(k, timeZone) {
            return INT(NewMoon(k) + 0.5 + timeZone / 24);
        }

        function getLunarMonth11(yy, timeZone) {
            const off = jdFromDate(31, 12, yy) - 2415021;
            const k = INT(off / 29.530588853);
            let nm = getNewMoonDay(k, timeZone);
            const sunLong = getSunLongitude(nm, timeZone);
            if (sunLong >= 9) {
                nm = getNewMoonDay(k - 1, timeZone);
            }
            return nm;
        }

        function getLeapMonthOffset(a11, timeZone) {
            const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
            let last = 0;
            let i = 1;
            let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
            do {
                last = arc;
                i++;
                arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
            } while (arc !== last && i < 14);
            return i - 1;
        }

        function convertSolar2Lunar(dd, mm, yy, timeZone = 7) {
            const dayNumber = jdFromDate(dd, mm, yy);
            const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
            let monthStart = getNewMoonDay(k + 1, timeZone);
            if (monthStart > dayNumber) {
                monthStart = getNewMoonDay(k, timeZone);
            }
            let a11 = getLunarMonth11(yy, timeZone);
            let b11 = a11;
            let lunarYear;
            if (a11 >= monthStart) {
                lunarYear = yy;
                a11 = getLunarMonth11(yy - 1, timeZone);
            } else {
                lunarYear = yy + 1;
                b11 = getLunarMonth11(yy + 1, timeZone);
            }
            const lunarDay = dayNumber - monthStart + 1;
            const diff = INT((monthStart - a11) / 29);
            let lunarLeap = 0;
            let lunarMonth = diff + 11;
            if (b11 - a11 > 365) {
                const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
                if (diff >= leapMonthDiff) {
                    lunarMonth = diff + 10;
                    if (diff === leapMonthDiff) {
                        lunarLeap = 1;
                    }
                }
            }
            if (lunarMonth > 12) lunarMonth -= 12;
            if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
            return [lunarDay, lunarMonth, lunarYear, lunarLeap];
        }

        function convertLunar2Solar(lunarDay, lunarMonth, lunarYear, lunarLeap, timeZone = 7) {
            let a11, b11;
            if (lunarMonth < 11) {
                a11 = getLunarMonth11(lunarYear - 1, timeZone);
                b11 = getLunarMonth11(lunarYear, timeZone);
            } else {
                a11 = getLunarMonth11(lunarYear, timeZone);
                b11 = getLunarMonth11(lunarYear + 1, timeZone);
            }
            let off = lunarMonth - 11;
            if (off < 0) off += 12;
            if (b11 - a11 > 365) {
                const leapOff = getLeapMonthOffset(a11, timeZone);
                let leapMonth = leapOff - 2;
                if (leapMonth < 0) leapMonth += 12;
                if (lunarLeap !== 0 && lunarMonth !== leapMonth) {
                    return [0, 0, 0];
                } else if (lunarLeap !== 0 || off >= leapOff) {
                    off += 1;
                }
            }
            const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
            const monthStart = getNewMoonDay(k + off, timeZone);
            return jdToDate(monthStart + lunarDay - 1);
        }

        // Lấy danh sách các tháng âm lịch trong một năm âm lịch (kèm độ dài 29 hoặc 30 ngày)
        function getLunarYearMonths(lunarYear, timeZone = 7) {
            const a11Prev = getLunarMonth11(lunarYear - 1, timeZone);
            const a11Curr = getLunarMonth11(lunarYear, timeZone);
            const hasLeap = (a11Curr - a11Prev) > 365;
            const leapOff = hasLeap ? getLeapMonthOffset(a11Prev, timeZone) : -1;
            let leapMonthNum = -1;
            if (hasLeap) {
                leapMonthNum = leapOff - 2;
                if (leapMonthNum < 0) leapMonthNum += 12;
                if (leapMonthNum === 0) leapMonthNum = 12;
            }

            const months = [];
            for (let m = 1; m <= 12; m++) {
                const jdStart = jdFromDate(...convertLunar2Solar(1, m, lunarYear, 0, timeZone));
                const nextM = m === 12 ? 1 : m + 1;
                const nextY = m === 12 ? lunarYear + 1 : lunarYear;
                const jdNext = (hasLeap && leapMonthNum === m)
                    ? jdFromDate(...convertLunar2Solar(1, m, lunarYear, 1, timeZone))
                    : jdFromDate(...convertLunar2Solar(1, nextM, nextY, 0, timeZone));
                months.push({ month: m, isLeap: false, days: jdNext - jdStart });

                if (hasLeap && leapMonthNum === m) {
                    const jdLeapStart = jdNext;
                    const jdAfterLeap = jdFromDate(...convertLunar2Solar(1, nextM, nextY, 0, timeZone));
                    months.push({ month: m, isLeap: true, days: jdAfterLeap - jdLeapStart });
                }
            }
            return months;
        }

        // ============================================================================
        // TRẠNG THÁI ỨNG DỤNG & THUẬT TOÁN NGẦM
        // ============================================================================
        const state = {
            husbandAge: 25,
            wifeAge: 23,
            month: 2,
            conceptionYear: 2026,
            husbandBirthYear: 2002,
            wifeBirthYear: 2004,
            inputMode: 'direct',    // 'direct' | 'year'
            monthFilter: 'ALL',     // 'ALL' | 'BOY' | 'GIRL'
            revCalType: 'SOLAR',    // 'SOLAR' | 'LUNAR'
            revBirthMode: 'DUE'     // 'DUE' | 'ACTUAL'
        };

        /**
         * THUẬT TOÁN TÍNH TOÁN NGẦM
         * Ẩn hoàn toàn khỏi giao diện, chỉ trả về kết quả Bé Trai ('BOY') hoặc Bé Gái ('GIRL')
         */
        function predictBabyGender(husbandAge, wifeAge, month) {
            const values = [husbandAge, wifeAge, month];
            let evenCount = 0;
            let oddCount = 0;

            values.forEach(num => {
                if (num % 2 === 0) evenCount++;
                else oddCount++;
            });

            const isBoy = (evenCount === 2 && oddCount === 1) || (oddCount === 3);
            return {
                gender: isBoy ? 'BOY' : 'GIRL',
                isBoy
            };
        }

        // Khởi tạo toàn bộ các select box (1970 - 2036 & 2010 - 2036)
        function initSelects() {
            // Dropdown năm thụ thai (2010 - 2036)
            const yearConceptionEl = document.getElementById('t1-conception-year');
            yearConceptionEl.innerHTML = '';
            for (let y = 2010; y <= 2036; y++) {
                const opt = document.createElement('option');
                opt.value = y;
                opt.textContent = `${y} (${getCanChi(y)})`;
                if (y === state.conceptionYear) opt.selected = true;
                yearConceptionEl.appendChild(opt);
            }

            // Dropdown năm sinh Chồng & Vợ (1970 - 2015)
            ['t1-husband-year', 't1-wife-year'].forEach(id => {
                const el = document.getElementById(id);
                el.innerHTML = '';
                const targetYear = id === 't1-husband-year' ? state.husbandBirthYear : state.wifeBirthYear;
                for (let y = 2015; y >= 1970; y--) {
                    const opt = document.createElement('option');
                    opt.value = y;
                    opt.textContent = `${y} (${getCanChi(y)})`;
                    if (y === targetYear) opt.selected = true;
                    el.appendChild(opt);
                }
            });

            // Dropdown tháng thụ thai ở Tab 2
            const t2MonthEl = document.getElementById('t2-month');
            t2MonthEl.innerHTML = '';
            for (let m = 1; m <= 12; m++) {
                const opt = document.createElement('option');
                opt.value = m;
                opt.textContent = `Tháng ${m} Âm lịch`;
                if (m === state.month) opt.selected = true;
                t2MonthEl.appendChild(opt);
            }

            // Khởi tạo select cho Tab 3 (2010 - 2036)
            const now = new Date();
            const defYear = Math.min(2036, Math.max(2010, now.getFullYear()));
            const defMonth = now.getMonth() + 1;
            const defDay = now.getDate();

            const sMonthEl = document.getElementById('rev-solar-month');
            sMonthEl.innerHTML = '';
            for (let m = 1; m <= 12; m++) {
                const opt = document.createElement('option');
                opt.value = m;
                opt.textContent = `Tháng ${m}`;
                if (m === defMonth) opt.selected = true;
                sMonthEl.appendChild(opt);
            }

            const sYearEl = document.getElementById('rev-solar-year');
            const lYearEl = document.getElementById('rev-lunar-year');
            sYearEl.innerHTML = '';
            lYearEl.innerHTML = '';
            for (let y = 2036; y >= 2010; y--) {
                const optS = document.createElement('option');
                optS.value = y;
                optS.textContent = `${y}`;
                if (y === defYear) optS.selected = true;
                sYearEl.appendChild(optS);

                const optL = document.createElement('option');
                optL.value = y;
                optL.textContent = `${y} (${getCanChi(y)})`;
                if (y === defYear) optL.selected = true;
                lYearEl.appendChild(optL);
            }

            syncSolarDays(defDay);
            populateLunarMonths();
            syncLunarDays(15);
        }

        function syncSolarDays(preferredDay) {
            const y = parseInt(document.getElementById('rev-solar-year').value, 10);
            const m = parseInt(document.getElementById('rev-solar-month').value, 10);
            const dayEl = document.getElementById('rev-solar-day');
            const currentDay = preferredDay || parseInt(dayEl.value, 10) || 1;
            const maxDays = new Date(y, m, 0).getDate();

            dayEl.innerHTML = '';
            for (let d = 1; d <= maxDays; d++) {
                const opt = document.createElement('option');
                opt.value = d;
                opt.textContent = `Ngày ${d}`;
                if (d === Math.min(currentDay, maxDays)) opt.selected = true;
                dayEl.appendChild(opt);
            }
        }

        function populateLunarMonths() {
            const lYear = parseInt(document.getElementById('rev-lunar-year').value, 10);
            const lMonthEl = document.getElementById('rev-lunar-month');
            const prevVal = lMonthEl.value;
            const months = getLunarYearMonths(lYear, 7);

            lMonthEl.innerHTML = '';
            months.forEach(item => {
                const val = `${item.month}-${item.isLeap ? 1 : 0}`;
                const opt = document.createElement('option');
                opt.value = val;
                opt.textContent = item.isLeap
                    ? `Tháng ${item.month} Nhuận (${item.days} ngày)`
                    : `Tháng ${item.month} (${item.days} ngày)`;
                if (val === prevVal) opt.selected = true;
                lMonthEl.appendChild(opt);
            });
        }

        function syncLunarDays(preferredDay) {
            const lYear = parseInt(document.getElementById('rev-lunar-year').value, 10);
            const rawMonthVal = document.getElementById('rev-lunar-month').value || '1-0';
            const [mStr, leapStr] = rawMonthVal.split('-');
            const m = parseInt(mStr, 10);
            const isLeap = leapStr === '1';

            const months = getLunarYearMonths(lYear, 7);
            const found = months.find(x => x.month === m && x.isLeap === isLeap);
            const maxDays = found ? found.days : 30;

            const dayEl = document.getElementById('rev-lunar-day');
            const currentDay = preferredDay || parseInt(dayEl.value, 10) || 1;

            dayEl.innerHTML = '';
            for (let d = 1; d <= maxDays; d++) {
                const opt = document.createElement('option');
                opt.value = d;
                opt.textContent = `Mùng ${d > 10 ? '' : ''}${d}`.replace('Mùng 11', 'Ngày 11').replace(/^Mùng (\d{2})$/, 'Ngày $1');
                if (d === Math.min(currentDay, maxDays)) opt.selected = true;
                dayEl.appendChild(opt);
            }
        }

        // Chuyển đổi giữa 3 Tab
        function switchTab(tabNumber) {
            [1, 2, 3].forEach(num => {
                const btn = document.getElementById(`tab-btn-${num}`);
                const panel = document.getElementById(`tab-panel-${num}`);
                if (num === tabNumber) {
                    btn.classList.add('active');
                    panel.classList.remove('hidden');
                } else {
                    btn.classList.remove('active');
                    panel.classList.add('hidden');
                }
            });
        }

        // Chuyển chế độ nhập liệu (Tuổi mụ trực tiếp vs Năm sinh)
        function setInputMode(mode) {
            state.inputMode = mode;
            const directGroup = document.getElementById('t1-group-direct');
            const yearGroup = document.getElementById('t1-group-year');
            const directBtn = document.getElementById('t1-mode-direct');
            const yearBtn = document.getElementById('t1-mode-year');

            if (mode === 'direct') {
                directGroup.classList.remove('hidden');
                yearGroup.classList.add('hidden');
                directBtn.classList.add('active');
                yearBtn.classList.remove('active');
            } else {
                directGroup.classList.add('hidden');
                yearGroup.classList.remove('hidden');
                directBtn.classList.remove('active');
                yearBtn.classList.add('active');
                handleYearSelect();
            }
        }

        // Khôi phục ví dụ mẫu: Tuổi mụ chồng = 25, Tuổi mụ vợ = 23
        function applySampleExample() {
            state.husbandAge = 25;
            state.wifeAge = 23;
            state.month = 2;
            state.conceptionYear = 2026;
            state.husbandBirthYear = 2002;
            state.wifeBirthYear = 2004;

            setInputMode('direct');
            syncAllInputs();
            renderAll();
        }

        // Xử lý nhập tuổi mụ trực tiếp (đồng bộ giữa cả 3 tab)
        function handleDirectAgeInput(who, rawVal) {
            const val = parseInt(rawVal, 10);
            if (isNaN(val) || val < 1) return;

            if (who === 'husband') {
                state.husbandAge = val;
                const impliedYear = state.conceptionYear - val + 1;
                if (impliedYear >= 1970 && impliedYear <= 2015) {
                    state.husbandBirthYear = impliedYear;
                }
            } else {
                state.wifeAge = val;
                const impliedYear = state.conceptionYear - val + 1;
                if (impliedYear >= 1970 && impliedYear <= 2015) {
                    state.wifeBirthYear = impliedYear;
                }
            }

            syncAllInputs();
            renderAll();
        }

        // Xử lý chọn năm sinh & năm thụ thai
        function handleYearSelect() {
            const cYear = parseInt(document.getElementById('t1-conception-year').value, 10);
            const hYear = parseInt(document.getElementById('t1-husband-year').value, 10);
            const wYear = parseInt(document.getElementById('t1-wife-year').value, 10);

            state.conceptionYear = cYear;
            state.husbandBirthYear = hYear;
            state.wifeBirthYear = wYear;

            state.husbandAge = Math.max(1, cYear - hYear + 1);
            state.wifeAge = Math.max(1, cYear - wYear + 1);

            syncAllInputs();
            renderAll();
        }

        // Xử lý chọn tháng ở Tab 2
        function handleMonthSelect(rawMonth) {
            const m = parseInt(rawMonth, 10);
            if (!isNaN(m) && m >= 1 && m <= 12) {
                state.month = m;
                syncAllInputs();
                renderTab2();
            }
        }

        // Mở nhanh chi tiết của 1 tháng khi chạm vào thẻ tháng ở Tab 1
        function inspectMonthDetail(month) {
            state.month = month;
            syncAllInputs();
            renderTab2();
            switchTab(2);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Đồng bộ dữ liệu trên toàn bộ ô nhập liệu của cả 3 Tab
        function syncAllInputs() {
            document.getElementById('t1-husband-age').value = state.husbandAge;
            document.getElementById('t1-wife-age').value = state.wifeAge;

            document.getElementById('t1-conception-year').value = state.conceptionYear;
            document.getElementById('t1-husband-year').value = state.husbandBirthYear;
            document.getElementById('t1-wife-year').value = state.wifeBirthYear;
            document.getElementById('t1-husband-calc-badge').textContent = `${state.husbandAge} tuổi`;
            document.getElementById('t1-wife-calc-badge').textContent = `${state.wifeAge} tuổi`;

            document.getElementById('t2-husband-age').value = state.husbandAge;
            document.getElementById('t2-wife-age').value = state.wifeAge;
            document.getElementById('t2-month').value = state.month;

            document.getElementById('t3-husband-age').value = state.husbandAge;
            document.getElementById('t3-wife-age').value = state.wifeAge;
        }

        // Đặt bộ lọc giới tính ở Tab 1
        function setMonthFilter(filterType) {
            state.monthFilter = filterType;
            document.getElementById('filter-all').className = `filter-btn ${filterType === 'ALL' ? 'active-all' : ''}`;
            document.getElementById('filter-boy').className = `filter-btn ${filterType === 'BOY' ? 'active-boy' : ''}`;
            document.getElementById('filter-girl').className = `filter-btn ${filterType === 'GIRL' ? 'active-girl' : ''}`;
            renderTab1();
        }

        // Render Tab 1 (Mặc định): Lưới 12 tháng âm lịch tinh gọn
        function renderTab1() {
            const gridEl = document.getElementById('all-months-grid');
            const summaryEl = document.getElementById('filter-summary-text');

            let boyCount = 0;
            let girlCount = 0;
            let cardsHtml = '';

            for (let m = 1; m <= 12; m++) {
                const res = predictBabyGender(state.husbandAge, state.wifeAge, m);
                if (res.isBoy) boyCount++;
                else girlCount++;

                const isDimmed = (state.monthFilter === 'BOY' && !res.isBoy) ||
                                 (state.monthFilter === 'GIRL' && res.isBoy);

                let estBirthMonth = (m + 9) % 12;
                if (estBirthMonth === 0) estBirthMonth = 12;

                cardsHtml += `
                    <div class="month-card ${res.isBoy ? 'boy' : 'girl'} ${isDimmed ? 'dimmed' : ''}" onclick="inspectMonthDetail(${m})" title="Chạm để xem chi tiết Tháng ${m}">
                        <div class="month-name">Tháng ${m} Âm lịch</div>
                        <div class="month-gender-badge">
                            <span>${res.isBoy ? '👦' : '👧'}</span>
                            <span>${res.isBoy ? 'Bé Trai' : 'Bé Gái'}</span>
                        </div>
                        <div class="month-due-row">
                            <span>Dự sinh:</span>
                            <strong>Tháng ${estBirthMonth} ÂL</strong>
                        </div>
                    </div>
                `;
            }

            gridEl.innerHTML = cardsHtml;
            summaryEl.innerHTML = `
                <span style="color: var(--boy-accent);">👦 ${boyCount} tháng Bé Trai</span> • 
                <span style="color: var(--girl-accent);">👧 ${girlCount} tháng Bé Gái</span>
            `;
        }

        // Render Tab 2: Tra cứu từng tháng
        function renderTab2() {
            const res = predictBabyGender(state.husbandAge, state.wifeAge, state.month);

            let estBirthMonth = (state.month + 9) % 12;
            if (estBirthMonth === 0) estBirthMonth = 12;
            const estBirthYear = (state.month + 9 > 12) ? state.conceptionYear + 1 : state.conceptionYear;

            const bannerEl = document.getElementById('main-result-banner');
            bannerEl.className = `result-banner ${res.isBoy ? 'boy' : 'girl'}`;
            bannerEl.innerHTML = `
                <div class="result-icon">${res.isBoy ? '👦' : '👧'}</div>
                <h3 class="result-heading">Dự kiến: ${res.isBoy ? 'Bé Trai' : 'Bé Gái'}</h3>
                <p class="result-desc">
                    Theo thông tin tra cứu với <strong>Chồng ${state.husbandAge} tuổi mụ</strong>, <strong>Vợ ${state.wifeAge} tuổi mụ</strong> và thụ thai vào <strong>Tháng ${state.month} Âm lịch</strong>.
                </p>
                <div class="summary-chips">
                    <span class="summary-chip">👨 Chồng: ${state.husbandAge} tuổi mụ</span>
                    <span class="summary-chip">👩 Vợ: ${state.wifeAge} tuổi mụ</span>
                    <span class="summary-chip">🗓️ Thụ thai: Tháng ${state.month} ÂL</span>
                    <span class="summary-chip">👶 Dự sinh: Tháng ${estBirthMonth}/${estBirthYear} ÂL</span>
                </div>
            `;
        }

        // Chuyển đổi loại lịch ở Tab 3 (Dương lịch vs Âm lịch)
        function setReverseCalendarType(type) {
            state.revCalType = type;
            document.getElementById('rev-cal-solar').classList.toggle('active', type === 'SOLAR');
            document.getElementById('rev-cal-lunar').classList.toggle('active', type === 'LUNAR');
            document.getElementById('rev-solar-inputs').classList.toggle('hidden', type !== 'SOLAR');
            document.getElementById('rev-lunar-inputs').classList.toggle('hidden', type !== 'LUNAR');
            renderReverseCalc();
        }

        // Chuyển đổi chế độ ngày sinh ở Tab 3 (Ngày dự sinh vs Ngày sinh thực tế có thiếu tháng/ngày)
        function setReverseBirthMode(mode) {
            state.revBirthMode = mode;
            document.getElementById('rev-birth-due').classList.toggle('active', mode === 'DUE');
            document.getElementById('rev-birth-actual').classList.toggle('active', mode === 'ACTUAL');
            document.getElementById('rev-preterm-inputs').classList.toggle('hidden', mode !== 'ACTUAL');
            renderReverseCalc();
        }

        // Render Tab 3: Tính ngược chính xác theo ngày trên lịch Âm - Dương Việt Nam
        function renderReverseCalc() {
            let birthJD, birthSolarText, birthLunarText;

            if (state.revCalType === 'SOLAR') {
                const d = parseInt(document.getElementById('rev-solar-day').value, 10);
                const m = parseInt(document.getElementById('rev-solar-month').value, 10);
                const y = parseInt(document.getElementById('rev-solar-year').value, 10);
                birthJD = jdFromDate(d, m, y);
                const [ld, lm, ly, lleap] = convertSolar2Lunar(d, m, y, 7);
                birthSolarText = `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
                birthLunarText = `${String(ld).padStart(2, '0')}/${String(lm).padStart(2, '0')}${lleap ? ' (Nhuận)' : ''}/${ly} (${getCanChi(ly)})`;
            } else {
                const ld = parseInt(document.getElementById('rev-lunar-day').value, 10);
                const rawM = document.getElementById('rev-lunar-month').value || '1-0';
                const [mStr, leapStr] = rawM.split('-');
                const lm = parseInt(mStr, 10);
                const lleap = parseInt(leapStr, 10);
                const ly = parseInt(document.getElementById('rev-lunar-year').value, 10);
                const [sd, sm, sy] = convertLunar2Solar(ld, lm, ly, lleap, 7);
                birthJD = jdFromDate(sd, sm, sy);
                birthSolarText = `${String(sd).padStart(2, '0')}/${String(sm).padStart(2, '0')}/${sy}`;
                birthLunarText = `${String(ld).padStart(2, '0')}/${String(lm).padStart(2, '0')}${lleap ? ' (Nhuận)' : ''}/${ly} (${getCanChi(ly)})`;
            }

            // Chuẩn thai kỳ 280 ngày (40 tuần / 9 tháng 10 ngày) trừ số ngày/tháng thiếu (nếu sinh non)
            let missingMonths = 0;
            let missingDays = 0;
            if (state.revBirthMode === 'ACTUAL') {
                missingMonths = Math.max(0, Math.min(4, parseInt(document.getElementById('rev-missing-months').value, 10) || 0));
                missingDays = Math.max(0, Math.min(29, parseInt(document.getElementById('rev-missing-days').value, 10) || 0));
            }
            const totalMissingDays = missingMonths * 30 + missingDays;
            const actualGestationDays = Math.max(150, 280 - totalMissingDays);

            // Lùi đúng số ngày trên lịch Julian để ra ngày thụ thai thực tế
            const conceptionJD = birthJD - actualGestationDays;
            const [cSD, cSM, cSY] = jdToDate(conceptionJD);
            const [cLD, cLM, cLY, cLLeap] = convertSolar2Lunar(cSD, cSM, cSY, 7);

            // Liệt kê chuỗi các tháng âm lịch đã đi qua trong thai kỳ để nhận diện tháng nhuận
            const traversedMonths = [];
            let scanJD = conceptionJD;
            let lastKey = '';
            while (scanJD <= birthJD) {
                const [sd, sm, sy] = jdToDate(scanJD);
                const [ld, lm, ly, lleap] = convertSolar2Lunar(sd, sm, sy, 7);
                const key = `${ly}-${lm}-${lleap}`;
                if (key !== lastKey) {
                    const yMonths = getLunarYearMonths(ly, 7);
                    const mObj = yMonths.find(x => x.month === lm && x.isLeap === (lleap === 1));
                    traversedMonths.push({
                        month: lm,
                        year: ly,
                        isLeap: lleap === 1,
                        days: mObj ? mObj.days : 30
                    });
                    lastKey = key;
                }
                scanJD += 15;
            }
            // Đảm bảo tháng cuối cùng tại birthJD được ghi nhận đầy đủ
            const [bSD, bSM, bSY] = jdToDate(birthJD);
            const [bLD, bLM, bLY, bLLeap] = convertSolar2Lunar(bSD, bSM, bSY, 7);
            const endKey = `${bLY}-${bLM}-${bLLeap}`;
            if (endKey !== lastKey) {
                const yMonths = getLunarYearMonths(bLY, 7);
                const mObj = yMonths.find(x => x.month === bLM && x.isLeap === (bLLeap === 1));
                traversedMonths.push({
                    month: bLM,
                    year: bLY,
                    isLeap: bLLeap === 1,
                    days: mObj ? mObj.days : 30
                });
            }

            const leapItem = traversedMonths.find(x => x.isLeap);
            const monthChainHtml = traversedMonths.map(x =>
                `<span style="display:inline-block; background:${x.isLeap ? '#fef3c7' : '#f1f5f9'}; border:1px solid ${x.isLeap ? '#f59e0b' : '#cbd5e1'}; color:${x.isLeap ? '#92400e' : '#334155'}; padding:2px 7px; border-radius:6px; font-size:12px; font-weight:700; margin:2px;">Th.${x.month}${x.isLeap ? ' Nhuận' : ''} (${x.days}n)</span>`
            ).join('');

            const res = predictBabyGender(state.husbandAge, state.wifeAge, cLM);

            const outputEl = document.getElementById('reverse-calc-output');
            outputEl.innerHTML = `
                <div style="font-size: 14.5px; line-height: 1.65;">
                    <div style="margin-bottom: 6px;">
                        • <strong>Mốc ngày ${state.revBirthMode === 'DUE' ? 'dự sinh' : 'sinh thực tế'}:</strong> 
                        ${birthSolarText} (DL) — <strong>${birthLunarText} (ÂL)</strong>
                    </div>
                    <div style="margin-bottom: 6px;">
                        • <strong>Thời gian thai kỳ áp dụng:</strong> 
                        <strong>${actualGestationDays} ngày</strong> ${totalMissingDays > 0 ? `(đã trừ ${missingMonths} tháng ${missingDays} ngày sinh thiếu)` : '(chuẩn 40 tuần / 280 ngày)'}
                    </div>
                    <div style="margin-bottom: 8px;">
                        • <strong>Thời điểm thụ thai ước tính:</strong> 
                        <strong style="color: var(--primary); font-size: 15.5px;">
                            Ngày ${cLD}/${cLM}${cLLeap ? ' (Nhuận)' : ''}/${cLY} Âm lịch
                        </strong>
                        <span style="color: var(--text-light); font-size: 13px;">(${String(cSD).padStart(2, '0')}/${String(cSM).padStart(2, '0')}/${cSY} DL)</span>
                    </div>
                    <div style="padding: 10px 12px; border-radius: 10px; background: ${res.isBoy ? 'var(--boy-bg)' : 'var(--girl-bg)'}; border: 1.5px solid ${res.isBoy ? 'var(--boy-border)' : 'var(--girl-border)'}; margin-bottom: 10px;">
                        <strong>Kết quả đối chiếu (Chồng ${state.husbandAge}t – Vợ ${state.wifeAge}t – Tháng ${cLM} ÂL):</strong><br>
                        <span style="color: ${res.isBoy ? 'var(--boy-accent)' : 'var(--girl-accent)'}; font-size: 17px; font-weight: 800;">
                            Dự kiến: ${res.isBoy ? '👦 Bé Trai' : '👧 Bé Gái'}
                        </span>
                    </div>
                    <div style="font-size: 12.5px; color: var(--text-muted);">
                        <div style="font-weight: 700; margin-bottom: 4px;">Chuỗi tháng âm lịch thực tế đã đếm (${traversedMonths.length} tháng):</div>
                        <div>${monthChainHtml}</div>
                    </div>
                </div>
                ${leapItem ? `
                <div class="leap-note">
                    ⚠️ <strong>Phát hiện tháng nhuận trong thai kỳ:</strong> Giai đoạn mang thai đi qua <strong>Tháng ${leapItem.month} Nhuận năm ${leapItem.year}</strong> (${leapItem.days} ngày). Hệ thống đã tự động cộng đủ số ngày tháng nhuận này vào phép tính lùi.
                </div>` : ''}
            `;
        }

        // Chèn khối hướng dẫn sức khỏe & canh ngày rụng trứng vào cuối cả 3 tab
        function renderSecretGuides() {
            document.querySelectorAll('[data-guide-slot]').forEach(slot => {
                slot.innerHTML = SECRET_GUIDE_HTML;
            });
        }

        function renderAll() {
            renderTab1();
            renderTab2();
            renderReverseCalc();
        }

        // Khởi chạy ứng dụng
        window.addEventListener('DOMContentLoaded', () => {
            initSelects();
            syncAllInputs();
            renderSecretGuides();
            renderAll();
        });
