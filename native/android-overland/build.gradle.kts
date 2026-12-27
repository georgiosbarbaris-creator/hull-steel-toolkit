plugins { id("com.android.application") }
// Overland’s Habit – Android (επί πληρωμή, Google Play). Το docs/overland μπαίνει μέσα στην εφαρμογή χωρίς τις οδηγίες πρώτων βοηθειών (content.js).
android {
    namespace = "gr.barbaris.overland"
    compileSdk = 36
    defaultConfig {
        applicationId = "gr.barbaris.overland"
        minSdk = 26
        targetSdk = 36
        versionCode = 3
        versionName = "1.1.1"
    }
    // Περιεχόμενο = docs/overland όπως το βγάζει το content.js + η native γέφυρα
    sourceSets { getByName("main") { assets.setSrcDirs(listOf("build/content", "../shared")) } }
    signingConfigs {
        create("release") {   // upload key: το ίδιο με την Επιβίωση 72+ (η Google υπογράφει την τελική εφαρμογή)
            val ks = System.getenv("SURVIVAL_KEYSTORE")
            if (ks != null && file(ks).exists()) {
                storeFile = file(ks)
                storePassword = System.getenv("SURVIVAL_KEYSTORE_PASSWORD")
                keyAlias = "survival72"
                keyPassword = System.getenv("SURVIVAL_KEYSTORE_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = false
            val ks = System.getenv("SURVIVAL_KEYSTORE")
            signingConfig = if (ks != null && file(ks).exists()) signingConfigs.getByName("release") else signingConfigs.getByName("debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
dependencies {
    implementation("androidx.core:core:1.13.1")
}
val content by tasks.registering(Exec::class) {
    workingDir = projectDir
    commandLine("node", "content.js", "build/content")
}
tasks.named("preBuild") { dependsOn(content) }
