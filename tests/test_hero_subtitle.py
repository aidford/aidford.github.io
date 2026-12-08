import pytest


@pytest.mark.parametrize(
    ('language', 'expected'),
    [
        ('en', 'ChatGPT answers when you ask. Aidford gets things done on your computer, on your phone, and at home on its own, and messages you when it’s done.'),
        ('uk', 'ChatGPT відповідає, коли ви його запитуєте. Aidford сам виконує справи на вашому комп’ютері, телефоні й удома та пише вам, коли все готово.'),
        ('fr', 'ChatGPT répond quand vous lui posez une question. Aidford agit de lui-même sur votre ordinateur, sur votre téléphone et chez vous, puis vous écrit quand c’est fait.'),
        ('ru', 'ChatGPT отвечает, когда вы его спросили. Aidford сам делает дела на вашем компьютере, телефоне и дома и пишет вам, когда готово'),
    ],
)
def test_hero_sub_long(language, expected):
    from test_site import load_i18n

    assert load_i18n()[language]['subLong'] == expected
