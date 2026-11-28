import {defineComponent, h, reactive, ref} from 'vue';

export const mockPath = ref(typeof window !== 'undefined' ? window.location.pathname : '/');

const isInternal = (href) =>
    typeof href === 'string' &&
    href.startsWith('/') &&
    !href.startsWith('//');

/**
 * Pengganti komponen <Link> Inertia khusus paket desain.
 * Tautan internal diteruskan ke App.vue lewat event mock.
 */
export const Link = defineComponent({
    name: 'MockInertiaLink',
    inheritAttrs: false,
    props: {
        href: {type: [String, Object], default: '#'},
        method: {type: String, default: 'get'},
        as: {type: String, default: 'a'},
    },
    setup(props, {slots, attrs}) {
        return () => {
            const tag = props.as === 'button' ? 'button' : 'a';
            const href = typeof props.href === 'string' ? props.href : '#';

            const onClick = (event) => {
                const method = String(props.method || 'get').toLowerCase();

                if (method !== 'get') {
                    event.preventDefault();
                    return;
                }

                if (!isInternal(href)) {
                    return;
                }

                event.preventDefault();
                window.dispatchEvent(
                    new CustomEvent('labkonis:mock-navigate', {
                        detail: {href},
                    }),
                );
            };

            return h(
                tag,
                {
                    ...attrs,
                    href: tag === 'a' ? href : undefined,
                    type: tag === 'button' ? 'button' : undefined,
                    onClick,
                },
                slots.default?.(),
            );
        };
    },
});

export const usePage = () => ({
    props: {
        auth: {user: null},
        flash: {},
    },
    url: mockPath.value,
});

export const Head = defineComponent({
    name: 'MockHead',
    setup(_, {slots}) {
        return () => slots.default?.();
    },
});

// GET di pratinjau cukup pindah rute dengan query, agar filter/paginasi bisa dicoba.
const kunjungi = (url, data = {}) => {
    const query = new URLSearchParams(Object.entries(data).filter(([, v]) => v !== '' && v != null)).toString();
    window.dispatchEvent(new CustomEvent('labkonis:mock-navigate', {
        detail: {href: query ? `${url}?${query}` : url, simpanScroll: true},
    }));
};

export const router = {
    visit: () => {},
    get: (url, data) => kunjungi(url, data),
    post: () => {},
    reload: () => {},
};

/**
 * Pengganti useForm Inertia. Di paket pratinjau formulir tidak dikirim ke server:
 * POST/PUT hanya memunculkan pemberitahuan; GET berpindah rute dengan query.
 */
export const useForm = (awal = {}) => {
    const bawaan = JSON.parse(JSON.stringify(awal));
    let ubah = (data) => data;

    const kirim = (method, url, opsi = {}) => {
        form.processing = true;
        window.setTimeout(() => {
            const data = ubah(form.data());
            form.processing = false;
            if (method === 'get') {
                kunjungi(url, data);
                opsi.onSuccess?.();
                opsi.onFinish?.();
                return;
            }
            window.dispatchEvent(new CustomEvent('labkonis:alert', {
                detail: {jenis: 'info', judul: 'Mode pratinjau', pesan: 'Formulir tidak dikirim di paket ini.'},
            }));
            opsi.onSuccess?.();
            opsi.onFinish?.();
        }, 400);
    };

    const form = reactive({
        ...JSON.parse(JSON.stringify(awal)),
        errors: {},
        hasErrors: false,
        processing: false,
        data: () => Object.fromEntries(Object.keys(bawaan).map((k) => [k, form[k]])),
        transform(fn) { ubah = fn; return form; },
        reset(...kunci) {
            (kunci.length ? kunci : Object.keys(bawaan)).forEach((k) => { form[k] = JSON.parse(JSON.stringify(bawaan[k])); });
            return form;
        },
        clearErrors(...kunci) {
            if (kunci.length) kunci.forEach((k) => delete form.errors[k]);
            else form.errors = {};
            form.hasErrors = Object.keys(form.errors).length > 0;
            return form;
        },
        get: (url, opsi) => kirim('get', url, opsi),
        post: (url, opsi) => kirim('post', url, opsi),
        put: (url, opsi) => kirim('put', url, opsi),
    });

    return form;
};
