abstract class ISignagePlayerAdapter {
  Future<void> initialize();
  Future<void> playMedia(String mediaUrl, {bool isHls = false, bool loop = true});
  Future<void> pause();
  Future<void> resume();
  Future<void> stop();
  Future<void> syncOfflineCache(List<String> mediaUrls);
}

class AndroidTvPlayerAdapter implements ISignagePlayerAdapter {
  @override
  Future<void> initialize() async {}

  @override
  Future<void> playMedia(String mediaUrl, {bool isHls = false, bool loop = true}) async {
    // Native ExoPlayer / BetterPlayer integration for Android TV
  }

  @override
  Future<void> pause() async {}

  @override
  Future<void> resume() async {}

  @override
  Future<void> stop() async {}

  @override
  Future<void> syncOfflineCache(List<String> mediaUrls) async {
    // Hive & device internal/external storage caching
  }
}

class TizenPlayerAdapter implements ISignagePlayerAdapter {
  @override
  Future<void> initialize() async {}

  @override
  Future<void> playMedia(String mediaUrl, {bool isHls = false, bool loop = true}) async {
    // Samsung AVPlay / Tizen AVPlayer bridge
  }

  @override
  Future<void> pause() async {}

  @override
  Future<void> resume() async {}

  @override
  Future<void> stop() async {}

  @override
  Future<void> syncOfflineCache(List<String> mediaUrls) async {}
}
