Throwaway test signing key so every build installs over the last one.
NOT for Google Play: Play uses its own upload key, made when the game is first uploaded.
Build: ANDROID_SDK=... KEYSTORE=$PWD/android/testkey/test.jks (full path) KSPASS=testtest android/build.sh
