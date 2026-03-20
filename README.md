# ZenPulse — AI Meditation App

## Как ИИ справился с мобильной спецификой

### Навигация

React Navigation v7 (`createNativeStackNavigator`) с кастомной тёмной темой — фон `#0f0a1e` задан и в `NavigationContainer`, и в `contentStyle`, чтобы не было белых вспышек между экранами. Player открывается анимацией `slide_from_bottom`. Навигация типизирована через `RootStackParamList`.

### SafeArea

Хук `useSafeAreaInsets()` на каждом экране вместо `SafeAreaView` — это позволяет точно комбинировать системные отступы (чёлка, Dynamic Island, домашний индикатор) с дизайнерскими (`SPACING`). Корректно работает на iPhone SE, Pro Max и Android с разной геометрией экрана.

### StatusBar

`<StatusBar style="light" />` на всех экранах + `backgroundColor: "#0f0a1e"` в `app.json` для iOS и Android — единый тёмный фон от момента запуска.

## Скринкасты

Видео процесса разработки и демонстрация работы на телефоне: [Google Drive](https://drive.google.com/drive/folders/1Bd4QKx9hUrV9VKw6-9U86N_rjKkKs9sl?usp=drive_link)
